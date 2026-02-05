using Microsoft.EntityFrameworkCore;
using QuizBattleGame.Client.Interface;
using QuizBattleGame.Data;
using System.Text.Json;

namespace QuizBattleGame.Services
{
  

    public class GameService : IGameService
    {
        private readonly GameDbContext _context;

        public GameService(GameDbContext context)
        {
            _context = context;
        }

        public async Task<List<QuestionDto>> GetQuestionsByCheckpointAsync(int checkpointId)
        {
            var questions = await _context.Questions
                .Where(q => q.CheckpointId == checkpointId)
                .Select(q => new QuestionDto
                {
                    Id = q.Id,
                    Text = q.Text,
                    CorrectAnswer = q.CorrectAnswer,
                    Category = q.Category,
                    QuestionType = q.QuestionType,
                    Options = !string.IsNullOrEmpty(q.Options)
                        ? JsonSerializer.Deserialize<List<string>>(q.Options, (JsonSerializerOptions?)null)!
                        : new List<string>(),
                    Damage = q.Damage
                })
                .ToListAsync();

            return questions;
        }

        public async Task<UserProgressDto> GetUserProgressAsync(string userId)
        {
            var progress = await _context.UserProgress
                .FirstOrDefaultAsync(p => p.UserId == userId);

            if (progress == null)
            {
                // Create new progress for user
                progress = new UserProgressEntity
                {
                    UserId = userId,
                    CurrentCheckpoint = 1,
                    Score = 0,
                    Completed = false
                };

                _context.UserProgress.Add(progress);
                await _context.SaveChangesAsync();
            }

            return new UserProgressDto
            {
                UserId = progress.UserId,
                CurrentCheckpoint = progress.CurrentCheckpoint,
                Score = progress.Score,
                Completed = progress.Completed
            };
        }

        public async Task SaveUserProgressAsync(string userId, int checkpoint, int score, bool completed)
        {
            var progress = await _context.UserProgress
                .FirstOrDefaultAsync(p => p.UserId == userId);

            if (progress != null)
            {
                progress.CurrentCheckpoint = checkpoint;
                progress.Score = score;
                progress.Completed = completed;
                progress.UpdatedAt = DateTime.UtcNow;

                await _context.SaveChangesAsync();
            }
        }

        public async Task<string> GenerateCertificateAsync(string userId, int finalScore)
        {
            // In a real implementation, you would:
            // 1. Generate a PDF using QuestPDF or iText7
            // 2. Upload it to cloud storage (Azure Blob, AWS S3, etc.)
            // 3. Save the URL to database

            var certificate = new CertificateEntity
            {
                UserId = userId,
                CertificateUrl = $"/certificates/{userId}_{DateTime.UtcNow:yyyyMMdd}.pdf",
                FinalScore = finalScore,
                IssuedAt = DateTime.UtcNow
            };

            _context.Certificates.Add(certificate);
            await _context.SaveChangesAsync();

            return certificate.CertificateUrl;
        }

        public async Task<CheckpointDto> GetCheckpointAsync(int checkpointId)
        {
            var checkpoint = await _context.Checkpoints
                .FirstOrDefaultAsync(c => c.Id == checkpointId);

            if (checkpoint == null)
                return null;

            return new CheckpointDto
            {
                Id = checkpoint.Id,
                Name = checkpoint.Name,
                Order = checkpoint.Order,
                EnemyName = checkpoint.EnemyName,
                EnemyHealth = checkpoint.EnemyHealth
            };
        }
    }

    // DTOs (Data Transfer Objects)
    public class QuestionDto
    {
        public int Id { get; set; }
        public string? Text { get; set; }
        public string? CorrectAnswer { get; set; }
        public string? Category { get; set; }
        public string? QuestionType { get; set; }
        public List<string> Options { get; set; } = new();
        public int Damage { get; set; }
    }

    public class UserProgressDto
    {
        public string? UserId { get; set; }
        public int CurrentCheckpoint { get; set; }
        public int Score { get; set; }
        public bool Completed { get; set; }
    }

    public class CheckpointDto
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        public int Order { get; set; }
        public string? EnemyName { get; set; }
        public int EnemyHealth { get; set; }
    }
}
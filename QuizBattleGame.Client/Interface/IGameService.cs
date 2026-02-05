using QuizBattleGame.Services;

namespace QuizBattleGame.Client.Interface
{
    public interface IGameService
    {
        Task<List<QuestionDto>> GetQuestionsByCheckpointAsync(int checkpointId);
        Task<UserProgressDto> GetUserProgressAsync(string userId);
        Task SaveUserProgressAsync(string userId, int checkpoint, int score, bool completed);
        Task<string> GenerateCertificateAsync(string userId, int finalScore);
        Task<CheckpointDto> GetCheckpointAsync(int checkpointId);
    }
}

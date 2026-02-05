using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace QuizBattleGame.Data
{
    // Database Context
    public class GameDbContext : DbContext
    {
        public GameDbContext(DbContextOptions<GameDbContext> options) : base(options)
        {
        }

        public DbSet<QuestionEntity> Questions { get; set; }
        public DbSet<UserProgressEntity> UserProgress { get; set; }
        public DbSet<CertificateEntity> Certificates { get; set; }
        public DbSet<CheckpointEntity> Checkpoints { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed some initial data
            modelBuilder.Entity<CheckpointEntity>().HasData(
                new CheckpointEntity { Id = 1, Name = "Programming Basics", Order = 1, EnemyName = "Code Bug", EnemyHealth = 100 },
                new CheckpointEntity { Id = 2, Name = "Data Structures", Order = 2, EnemyName = "Stack Overflow Monster", EnemyHealth = 120 },
                new CheckpointEntity { Id = 3, Name = "Advanced Concepts", Order = 3, EnemyName = "Final Boss", EnemyHealth = 150 }
            );

            modelBuilder.Entity<QuestionEntity>().HasData(
                new QuestionEntity
                {
                    Id = 1,
                    Text = "What does 'OOP' stand for in programming?",
                    CorrectAnswer = "Object-Oriented Programming",
                    Category = "Programming",
                    QuestionType = "MultipleChoice",
                    Options = "[\"Object-Oriented Programming\",\"Open-Output Protocol\",\"Optimized Operation Process\",\"Online Operating Platform\"]",
                    Damage = 25,
                    CheckpointId = 1
                },
                new QuestionEntity
                {
                    Id = 2,
                    Text = "Which keyword is used to create a class in C#?",
                    CorrectAnswer = "class",
                    Category = "Programming",
                    QuestionType = "FreeText",
                    Damage = 20,
                    CheckpointId = 1
                },
                new QuestionEntity
                {
                    Id = 3,
                    Text = "Which data structure uses LIFO (Last In, First Out)?",
                    CorrectAnswer = "Stack",
                    Category = "Data Structures",
                    QuestionType = "MultipleChoice",
                    Options = "[\"Queue\",\"Stack\",\"Array\",\"Linked List\"]",
                    Damage = 20,
                    CheckpointId = 2
                }
            );
        }
    }

    // Models/Entities
    [Table("questions")]
    public class QuestionEntity
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Required]
        [Column("text")]
        [MaxLength(500)]
        public string Text { get; set; }

        [Required]
        [Column("correct_answer")]
        [MaxLength(200)]
        public string CorrectAnswer { get; set; }

        [Column("category")]
        [MaxLength(100)]
        public string Category { get; set; }

        [Column("question_type")]
        [MaxLength(50)]
        public string QuestionType { get; set; } // "FreeText" or "MultipleChoice"

        [Column("options")]
        public string? Options { get; set; } // JSON string for multiple choice options

        [Column("damage")]
        public int Damage { get; set; } = 20;

        [Column("checkpoint_id")]
        public int CheckpointId { get; set; }

        [ForeignKey("CheckpointId")]
        public CheckpointEntity Checkpoint { get; set; }

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } 
    }

    [Table("checkpoints")]
    public class CheckpointEntity
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Required]
        [Column("name")]
        [MaxLength(200)]
        public string Name { get; set; }

        [Column("order")]
        public int Order { get; set; }

        [Column("enemy_name")]
        [MaxLength(100)]
        public string EnemyName { get; set; }

        [Column("enemy_health")]
        public int EnemyHealth { get; set; } = 100;

        public ICollection<QuestionEntity> Questions { get; set; }
    }

    [Table("user_progress")]
    public class UserProgressEntity
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Required]
        [Column("user_id")]
        [MaxLength(100)]
        public string UserId { get; set; }

        [Column("current_checkpoint")]
        public int CurrentCheckpoint { get; set; } = 1;

        [Column("score")]
        public int Score { get; set; } = 0;

        [Column("completed")]
        public bool Completed { get; set; } = false;

        [Column("created_at")]
        public DateTime CreatedAt { get; set; } 

        [Column("updated_at")]
        public DateTime UpdatedAt { get; set; } 
    }

    [Table("certificates")]
    public class CertificateEntity
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Required]
        [Column("user_id")]
        [MaxLength(100)]
        public string UserId { get; set; }

        [Column("certificate_url")]
        [MaxLength(500)]
        public string CertificateUrl { get; set; }

        [Column("final_score")]
        public int FinalScore { get; set; }

        [Column("issued_at")]
        public DateTime IssuedAt { get; set; }
    }
}
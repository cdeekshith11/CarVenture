using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Transactions_Services_API.Migrations
{
    /// <inheritdoc />
    public partial class UpdatedReview : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "Rating",
                table: "tbl_Transactions",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Review",
                table: "tbl_Transactions",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Rating",
                table: "tbl_Transactions");

            migrationBuilder.DropColumn(
                name: "Review",
                table: "tbl_Transactions");
        }
    }
}

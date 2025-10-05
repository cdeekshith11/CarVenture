using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Transactions_Services_API.Migrations
{
    /// <inheritdoc />
    public partial class UpdatedTransactionTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_Transactions",
                table: "Transactions");

            migrationBuilder.RenameTable(
                name: "Transactions",
                newName: "tbl_Transactions");

            migrationBuilder.AddPrimaryKey(
                name: "PK_tbl_Transactions",
                table: "tbl_Transactions",
                column: "TransactionId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_tbl_Transactions",
                table: "tbl_Transactions");

            migrationBuilder.RenameTable(
                name: "tbl_Transactions",
                newName: "Transactions");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Transactions",
                table: "Transactions",
                column: "TransactionId");
        }
    }
}

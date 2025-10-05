using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Cars_Services_API.Migrations
{
    /// <inheritdoc />
    public partial class UpdatedCar : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Transmisson",
                table: "cars",
                newName: "Transmission");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Transmission",
                table: "cars",
                newName: "Transmisson");
        }
    }
}

using System.ComponentModel.DataAnnotations;

namespace AphaMUAPI.Models
{
    public class VehicleCreateRequest
    {
        [Required]
        public string? Make { get; set; }

        [Required]
        public string? Model { get; set; }

        [Range(1886, 2100)]
        public int Year { get; set; }
    }
}

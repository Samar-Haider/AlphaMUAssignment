using System.Text.Encodings.Web;
using AphaMUAPI.Models;

namespace AphaMUAPI.Services
{
    public interface IVehicleStore
    {
        IReadOnlyList<Vehicle> GetAll();
        Vehicle Add(VehicleCreateRequest request);
    }

    public sealed class VehicleStore : IVehicleStore
    {
        private readonly List<Vehicle> _vehicles = new()
        {
            new Vehicle { Make = "Toyota", Model = "Corolla", Year = 2018 },
            new Vehicle { Make = "Ford", Model = "F-150", Year = 2020 },
            new Vehicle { Make = "Tesla", Model = "Model 3", Year = 2022 }
        };

        private readonly object _gate = new();
        private readonly HtmlEncoder _htmlEncoder = HtmlEncoder.Default;

        public IReadOnlyList<Vehicle> GetAll()
        {
            lock (_gate)
            {
                return _vehicles.ToList();
            }
        }

        public Vehicle Add(VehicleCreateRequest request)
        {
            var vehicle = new Vehicle
            {
                Make = _htmlEncoder.Encode(request.Make ?? string.Empty),
                Model = _htmlEncoder.Encode(request.Model ?? string.Empty),
                Year = request.Year
            };

            lock (_gate)
            {
                _vehicles.Add(vehicle);
            }

            return vehicle;
        }
    }
}

using AphaMUAPI.Models;
using AphaMUAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace AphaMUAPI.Controllers
{
    [ApiController]
    [Route("vehicles")]
    public class VehiclesController : ControllerBase
    {
        private readonly IVehicleStore _vehicleStore;

        public VehiclesController(IVehicleStore vehicleStore)
        {
            _vehicleStore = vehicleStore;
        }

        [HttpGet]
        public ActionResult<IReadOnlyList<Vehicle>> GetAll()
        {
            return Ok(_vehicleStore.GetAll());
        }

        [HttpPost]
        public ActionResult<Vehicle> Add([FromBody] VehicleCreateRequest request)
        {
            var vehicle = _vehicleStore.Add(request);
            return Ok(vehicle);
        }
    }
}

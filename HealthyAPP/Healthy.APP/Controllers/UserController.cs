using HealthyAPP.ApplicationLayer.Contract;
using HealthyAPP.ApplicationLayer.DTOs.User;
using HealthyAPP.DomainLayer.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Healthy.APP.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : Controller
    {
        private readonly IUserService _userService;

        public UserController(IUserService userService)
        {
          _userService = userService;
        }

        [HttpGet]
        [Route("getAllUsers")]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userService.GetAllUsers();
            return Ok(new { success = true, data = users });
        }

        [HttpGet]
        [Route("getUserById/{id}")]
        public async Task<IActionResult> GetUserById(int id)
        {
            var user = await _userService.GetUserById(id);
            return Ok(new { success = true, data = user });
        }

        [HttpPost]
        [Route("createUser")]

        public async Task<IActionResult> CreateUser([FromBody] CreateUserDTO request)
        {
            var user = await _userService.CreateUser(request);
            return Ok(new { success = true, data = user });

        }

        [HttpPut]
        [Route("updateUser/{id}")]

        public async Task<IActionResult> UpdateUser([FromBody] UpdateUserDTO request)
        {
           var result = await _userService.UpdateUser(request);

            return Ok(new { message = result });

        }

        [HttpDelete]
        [Route("DeleteUser/{id}")]

        public async Task<IActionResult> DeleteUser(int id)
        {
            var result = await _userService.DeleteUser(id);

            return Ok(new { message = result });
        }
    }
}

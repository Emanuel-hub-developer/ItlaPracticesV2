using HealthyAPP.ApplicationLayer.DTOs.HealthLog;

namespace HealthyAPP.ApplicationLayer.Contract
{
    public interface IHealthLogService
    {
        Task<HealthLogDTO> CreateHealthLog(CreateHealthLogDTO request);
        Task<string> DeleteHealthLog(int id);
        Task<List<HealthLogDTO>> GetAllHealthLogs();
        Task<HealthLogDTO> GetHealthLogById(int id);
        Task<string> UpdateHealthLog(UpdateHealthLogDTO request);
    }
}
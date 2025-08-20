using HealthyAPP.ApplicationLayer.DTOs.MealPlan;

namespace HealthyAPP.ApplicationLayer.Contract
{
    public interface IMealPlanService
    {
        Task<MealPlanDTO> CreateMealPlan(CreateMealPlanDTO request);
        Task<string> DeleteMealPlan(int id);
        Task<List<MealPlanDTO>> GetAllMealPlans();
        Task<MealPlanDTO> GetMealPlanById(int id);
        Task<string> UpdateMealPlan(UpdateMealPlanDTO request);
    }
}
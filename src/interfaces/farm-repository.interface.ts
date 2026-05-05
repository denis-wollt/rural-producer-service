import { CreateFarmModelDTO, UpdateFarmDTO } from "@dtos/farm.dto";

export interface FarmRepository {
    create(params: CreateFarmModelDTO);
    getById(id: number);
    update(id: number, farmData: Partial<UpdateFarmDTO>);
    addCrops(farmId: number, crops: number[], createdBy: number);
    getCrops(farmId: number);
}

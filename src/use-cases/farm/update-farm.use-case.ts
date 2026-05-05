import { UpdateFarmDTO } from '@dtos/farm.dto';
import { FarmRepository } from '@interfaces/farm-repository.interface';
import { injectable } from 'tsyringe';

export interface UpdateFarmUseCaseRequest {
    id: number;
    data: Partial<UpdateFarmDTO>;
}

export interface UpdateFarmUseCaseResponse {
    id: number;
    name: string;
    city: string;
    state: string;
    agriculturalArea: number;
    vegetationArea: number;
    totalArea: number;
    crops: string[];
}

@injectable()
export class UpdateFarmUseCase {
    constructor(private readonly farmRepository: FarmRepository) {}

    async execute(request: UpdateFarmUseCaseRequest): Promise<UpdateFarmUseCaseResponse> {
        const { id, data } = request;

        const existingFarm = await this.farmRepository.getById(id);
        if (!existingFarm) {
            throw new Error('Farm not found');
        }

        if (data.totalArea !== undefined && data.agriculturalArea !== undefined && data.vegetationArea !== undefined) {
            const totalArea = data.totalArea;
            const agriculturalArea = data.agriculturalArea;
            const vegetationArea = data.vegetationArea;

            if (agriculturalArea + vegetationArea > totalArea) {
                throw new Error('Sum of agricultural area and vegetation area cannot exceed total area');
            }
        } else if (data.agriculturalArea !== undefined || data.vegetationArea !== undefined) {
            const totalArea = data.totalArea ?? existingFarm.totalArea;
            const agriculturalArea = data.agriculturalArea ?? existingFarm.agriculturalArea;
            const vegetationArea = data.vegetationArea ?? existingFarm.vegetationArea;

            if (agriculturalArea + vegetationArea > totalArea) {
                throw new Error('Sum of agricultural area and vegetation area cannot exceed total area');
            }
        }

        const updatedFarm = await this.farmRepository.update(id, data);

        if (!updatedFarm) {
            throw new Error('Farm not found');
        }

        return {
            id: updatedFarm.id,
            name: updatedFarm.name,
            city: updatedFarm.city,
            state: updatedFarm.state,
            agriculturalArea: updatedFarm.agriculturalArea,
            vegetationArea: updatedFarm.vegetationArea,
            totalArea: updatedFarm.totalArea,
            crops: updatedFarm.crops || [],
        };
    }
}

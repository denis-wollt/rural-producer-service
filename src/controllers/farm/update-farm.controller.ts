import { Request, Response } from 'express';
import { UpdateFarmUseCase } from '@useCases/farm/update-farm.use-case';
import { injectable } from 'tsyringe';

@injectable()
export class UpdateFarmController {
    constructor(private readonly updateFarmUseCase: UpdateFarmUseCase) {}

    async handle(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            const farmId = parseInt(id);

            if (isNaN(farmId)) {
                return res.status(400).json({
                    error: 'Invalid farm ID',
                    message: 'Farm ID must be a valid number',
                });
            }

            const { name, city, state, agriculturalArea, vegetationArea, totalArea } = req.body;

            const updateData = {};
            if (name !== undefined) updateData['name'] = name;
            if (city !== undefined) updateData['city'] = city;
            if (state !== undefined) updateData['state'] = state;
            if (agriculturalArea !== undefined) updateData['agriculturalArea'] = agriculturalArea;
            if (vegetationArea !== undefined) updateData['vegetationArea'] = vegetationArea;
            if (totalArea !== undefined) updateData['totalArea'] = totalArea;

            const result = await this.updateFarmUseCase.execute({
                id: farmId,
                data: updateData,
            });

            return res.status(200).json(result);
        } catch (error) {
            if (error.message === 'Farm not found') {
                return res.status(404).json({
                    error: 'Not Found',
                    message: 'Farm not found',
                });
            }

            if (error.message.includes('cannot exceed total area')) {
                return res.status(400).json({
                    error: 'Validation Error',
                    message: error.message,
                });
            }

            return res.status(500).json({
                error: 'Internal Server Error',
                message: 'An unexpected error occurred',
            });
        }
    }
}

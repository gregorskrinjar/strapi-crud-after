import { mapCustomer } from '../../customer/utils/customer.mapper';
import { mapVehicle } from '../../vehicle/utils/vehicle.mapper';

export const mapNote = (note: any) => {
  if (!note) {
    return note;
  }

  return {
    documentId: note.documentId,
    id: note.id,
    title: note.title,
    content: note.content,
    customer: note.customer ? mapCustomer(note.customer) : note.customer,
    vehicle: note.vehicle ? mapVehicle(note.vehicle) : note.vehicle,
    createdAt: note.createdAt,
    updatedAt: note.updatedAt,
  };
};

export const mapNotes = (notes: any[]) => notes.map(mapNote);

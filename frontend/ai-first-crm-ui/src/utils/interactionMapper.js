export function mapApiInteractionToUI(api) {
  return {
    id: api.id.toString(),
    doctorName: api.doctor_name,
    interactionType: api.interaction_type,
    followUpDate: api.follow_up_date,
    data: {
      doctorName: api.doctor_name,
      specialization: api.specialization || "",
      interactionType: api.interaction_type,
      products: api.products ? api.products.split(",") : [],
      followUpRequired: !!api.follow_up_required,
      followUpDate: api.follow_up_date,
      notes: api.notes || "",
    },
  };
}

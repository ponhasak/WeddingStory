"use server";

import { getTemplates as fetchAll, getTemplateById as fetchById } from "@/services/template-service";

export async function getTemplates() {
  const templates = await fetchAll();
  return { success: true, data: templates };
}

export async function getTemplateById(id: string) {
  const template = await fetchById(id);
  if (!template) {
    return { success: false, error: "Template not found." };
  }
  return { success: true, data: template };
}

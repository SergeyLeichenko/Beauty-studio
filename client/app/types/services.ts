import type { Component } from "vue";

export interface ServiceCard {
  title: string;
  description: string;
  image: string;
  slug: string;
}

export interface ServiceItem {
  icon: Component | string;
  title: string;
}

export interface Service {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: ServiceItem[];
  steps: ServiceItem[];
}

export type ServiceSlug = "coloring" | "haircut" | "restoration";

export type ServiceDetail = Record<ServiceSlug, Service>;

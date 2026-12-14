import { Title } from "./../../.nuxt/components.d";
import type { Component } from "vue";

export interface CardItem {
  title: string;
  icon?: Component | string;
  description?: string;
}

export interface NavigationItem {
  label: string;
  path: string;
}

export interface Title {
  icon?: boolean;
  upTitle: string;
  title: string;
  subtitle?: string;
  description: string;
}

export interface BreadcrumbItem {
  label: string;
  link?: string;
}

export interface SelectOption {
  label: string;
  value: string | number;
}
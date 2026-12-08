
<script setup lang="ts">
import { Instagram, Facebook, ArrowUpRight } from 'lucide-vue-next'

const { t } = useI18n()
const localePath = useLocalePath()

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-surface-alt text-text">
    <div class="mx-auto max-w-7xl px-5 py-16 lg:px-8">

      <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

        <!-- Brand -->
        <div class="lg:col-span-1">
          <NuxtLink :to="localePath('/')" class="inline-block">
            <span class="font-display text-3xl">
              Beauty Studio
            </span>
          </NuxtLink>

          <p class="mt-5 max-w-xs text-sm leading-7 text-muted">
            {{ t('footer.description') }}
          </p>

          <div class="mt-6 flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              class="text-text-secondary transition-colors hover:text-primary-light"
            >
              <Instagram :size="20" />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              class="text-text-secondary transition-colors hover:text-primary-light"
            >
              <Facebook :size="20" />
            </a>
          </div>
        </div>

        <!-- Navigation -->
        <div>
          <h3 class="mb-6 font-display text-xl">
            {{ t('footer.navigation') }}
          </h3>

          <ul class="space-y-4 text-sm text-muted">
            <li>
              <NuxtLink :to="localePath('/services')" class="hover:text-text">
                {{ t('common.services') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/specialists')" class="hover:text-text">
                {{ t('common.specialists') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/about')" class="hover:text-text">
                {{ t('common.about') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/contacts')" class="hover:text-text">
                {{ t('common.contacts') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/shop')" class="hover:text-text">
                {{ t('common.shop') }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contacts -->
        <div>
          <h3 class="mb-6 font-display text-xl">
            {{ t('footer.contacts') }}
          </h3>

          <ul class="space-y-4 text-sm text-muted">
            <li>
              <a href="tel:+380000000000" class="hover:text-text">
                +380 (00) 000 00 00
              </a>
            </li>
            <li>
              <a href="mailto:hello@beautystudio.com" class="hover:text-text">
                hello@beautystudio.com
              </a>
            </li>
            <li>
              Ukraine, Kyiv
            </li>
          </ul>
        </div>

        <!-- Working hours -->
        <div>
          <h3 class="mb-6 font-display text-xl">
            {{ t('footer.workingHours') }}
          </h3>

          <ul class="space-y-4 text-sm text-muted">
            <li>{{ t('footer.weekdays') }}: 09:00 – 20:00</li>
            <li>{{ t('footer.weekend') }}: 10:00 – 18:00</li>
          </ul>

          <NuxtLink
            :to="localePath('/booking')"
            class="mt-7 inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-white"
          >
            {{ t('common.booking') }}
            <ArrowUpRight :size="16" />
          </NuxtLink>
        </div>
      </div>

      <div class="mt-16 border-t border-border pt-7 text-center text-xs text-white/40 sm:flex sm:justify-between">
        <p>© {{ currentYear }} Beauty Studio. All rights reserved.</p>
        <p class="mt-3 sm:mt-0">Made with care and beauty.</p>
      </div>
    </div>
  </footer>
</template>

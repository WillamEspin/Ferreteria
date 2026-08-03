<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const emit = defineEmits(['update:config'])

function updateItem(index: number, key: string, value: any) {
  const members = [...(props.config.members || [])]

  members[index] = { ...members[index], [key]: value }
  emit('update:config', { ...props.config, members })
}

function addItem() {
  const members = [...(props.config.members || [])]

  members.push({ name: 'Nuevo miembro', role: 'Rol', avatar: '', twitter: '', linkedin: '', facebook: '', instagram: '' })
  emit('update:config', { ...props.config, members })
}

function removeItem(index: number) {
  const members = [...(props.config.members || [])]

  members.splice(index, 1)
  emit('update:config', { ...props.config, members })
}
</script>

<template>
  <div>
    <VSlider
      label="Columnas"
      :model-value="config.columns"
      :min="1"
      :max="6"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, columns: $event })"
    />
    <VDivider class="mb-2" />
    <div
      v-for="(member, index) in config.members"
      :key="index"
      class="mb-3 pa-2 border rounded"
    >
      <div class="d-flex align-center mb-1">
        <span class="text-caption font-weight-medium flex-grow-1">Miembro {{ index + 1 }}</span>
        <VBtn
          icon="ri-delete-bin-6-line"
          size="small"
          variant="text"
          color="error"
          @click="removeItem(index)"
        />
      </div>
      <VTextField
        label="Nombre"
        :model-value="member.name"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'name', $event)"
      />
      <VTextField
        label="Cargo"
        :model-value="member.role"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'role', $event)"
      />
      <VTextField
        label="URL avatar"
        :model-value="member.avatar"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'avatar', $event)"
      />
      <VTextField
        label="Twitter"
        :model-value="member.twitter"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'twitter', $event)"
      />
      <VTextField
        label="LinkedIn"
        :model-value="member.linkedin"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'linkedin', $event)"
      />
      <VTextField
        label="Facebook"
        :model-value="member.facebook"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'facebook', $event)"
      />
      <VTextField
        label="Instagram"
        :model-value="member.instagram"
        hide-details
        density="compact"
        @update:model-value="updateItem(index, 'instagram', $event)"
      />
    </div>
    <VBtn
      color="primary"
      variant="tonal"
      size="small"
      prepend-icon="ri-add-line"
      @click="addItem"
    >
      Añadir miembro
    </VBtn>
  </div>
</template>

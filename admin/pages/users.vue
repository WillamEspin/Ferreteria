<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import type { Ref } from 'vue'
import type { User } from '@shared/types'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { confirm } = useConfirmDialog()

const api = useApi()
const search = ref('')
const users = ref<User[]>([])
const editDialog = ref(false)
const createDialog = ref(false)
const selectedUser = ref<User | null>(null)

const createAvatarInput = ref<HTMLInputElement | null>(null)
const editAvatarInput = ref<HTMLInputElement | null>(null)
const createUploading = ref(false)
const editUploading = ref(false)
const createShowPassword = ref(false)
const createShowConfirm = ref(false)
const editShowPassword = ref(false)
const editShowConfirm = ref(false)
const createPasswordError = ref('')
const editPasswordError = ref('')
const createError = ref('')
const editError = ref('')

const roleOptions = ['super-admin', 'admin', 'manager', 'viewer']

function emptyForm() {
  return {
    name: '',
    last_name: '',
    email: '',
    password: '',
    password_confirmation: '',
    phone: '',
    address: '',
    avatar: '',
    role: '',
    is_active: true,
  }
}

const createForm = reactive(emptyForm())
const form = reactive(emptyForm())

function formatDate(value: string | null | undefined) {
  if (!value)
    return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime()))
    return value

  return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })
}

function getUserRole(u: User) {
  const role = u.role || (u.roles && u.roles[0]) || 'sin rol'

  return role.charAt(0).toUpperCase() + role.slice(1).replace(/-/g, ' ')
}

function getFullName(u: User) {
  return [u.name, u.last_name].filter(Boolean).join(' ')
}

async function loadUsers() {
  try {
    const params: any = {}
    if (search.value)
      params.search = search.value
    const { data } = await api.get('/users', { params })

    users.value = data.data || []
  }
  catch {
    users.value = []
  }
}

async function uploadAvatar(file: File | undefined, target: any, uploading: Ref<boolean>) {
  if (!file)
    return
  uploading.value = true
  try {
    const fd = new FormData()

    fd.append('file', file)

    const { data } = await api.post('/users/avatar', fd)

    target.avatar = data.data.url
  }
  catch {
    // ignore upload errors
  }
  finally {
    uploading.value = false
  }
}

function onCreateFileChange(event: Event) {
  const input = event.target as HTMLInputElement

  uploadAvatar(input.files?.[0], createForm, createUploading)
  input.value = ''
}

function onEditFileChange(event: Event) {
  const input = event.target as HTMLInputElement

  uploadAvatar(input.files?.[0], form, editUploading)
  input.value = ''
}

function validatePasswords(password: string, confirmation: string, errorRef: Ref<string>) {
  if (password !== confirmation) {
    errorRef.value = 'Las contraseñas no coinciden'

    return false
  }
  errorRef.value = ''

  return true
}

function openCreate() {
  Object.assign(createForm, emptyForm())
  createPasswordError.value = ''
  createError.value = ''
  createShowPassword.value = false
  createShowConfirm.value = false
  createDialog.value = true
}

async function saveCreate() {
  if (!validatePasswords(createForm.password, createForm.password_confirmation, createPasswordError))
    return
  createError.value = ''
  try {
    await api.post('/users', createForm)
    createDialog.value = false
    loadUsers()
  }
  catch (err: any) {
    createError.value = err.response?.data?.message || 'No se pudo crear el usuario'
  }
}

function openEdit(u: User) {
  selectedUser.value = u
  Object.assign(form, {
    name: u.name || '',
    last_name: u.last_name || '',
    email: u.email || '',
    password: '',
    password_confirmation: '',
    phone: u.phone || '',
    address: u.address || '',
    avatar: u.avatar || '',
    role: (u.role || (u.roles && u.roles[0])) || '',
    is_active: u.is_active,
  })
  editPasswordError.value = ''
  editError.value = ''
  editShowPassword.value = false
  editShowConfirm.value = false
  editDialog.value = true
}

async function save() {
  if (!selectedUser.value)
    return
  if (form.password && !validatePasswords(form.password, form.password_confirmation, editPasswordError))
    return
  const payload: Record<string, any> = { ...form }
  if (!payload.password) {
    delete payload.password
    delete payload.password_confirmation
  }
  editError.value = ''
  try {
    await api.put(`/users/${selectedUser.value.id}`, payload)
    editDialog.value = false
    loadUsers()
  }
  catch (err: any) {
    editError.value = err.response?.data?.message || 'No se pudo actualizar el usuario'
  }
}

async function toggleActive(u: User) {
  const action = u.is_active ? 'bloquear' : 'desbloquear'
  const ok = await confirm({ title: `${action.charAt(0).toUpperCase() + action.slice(1)} usuario`, message: `¿Seguro que quieres <strong>${action}</strong> a <strong>"${getFullName(u)}"</strong>?`, confirmText: action === 'bloquear' ? 'Bloquear' : 'Desbloquear', color: u.is_active ? 'warning' : 'success' })
  if (!ok)
    return
  await api.patch(`/users/${u.id}/toggle-active`)
  loadUsers()
}

async function remove(u: User) {
  const ok = await confirm({ title: 'Eliminar usuario', message: `¿Eliminar usuario <strong>"${getFullName(u)}"</strong>?`, confirmText: 'Eliminar', color: 'error' })
  if (!ok)
    return
  await api.delete(`/users/${u.id}`)
  loadUsers()
}

onMounted(loadUsers)
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardTitle class="d-flex align-center">
          <span class="text-h5">Usuarios del Sistema</span>
          <VSpacer />
          <VTextField
            v-model="search"
            density="compact"
            placeholder="Buscar..."
            prepend-inner-icon="ri-search-line"
            variant="outlined"
            hide-details
            style="max-width: 250px"
            class="me-2"
            clearable
            @update:model-value="loadUsers"
          />
          <VBtn
            color="primary"
            prepend-icon="ri-add-line"
            @click="openCreate"
          >
            Nuevo Usuario
          </VBtn>
        </VCardTitle>
        <VCardText>
          <VTable class="text-no-wrap">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Rol</th>
                <th>Último acceso</th>
                <th>Estado</th>
                <th class="text-center">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="u in users"
                :key="u.id"
              >
                <td>
                  <div class="d-flex align-center">
                    <VAvatar
                      :color="u.avatar ? undefined : 'primary'"
                      :variant="u.avatar ? undefined : 'tonal'"
                      size="32"
                      class="me-2"
                    >
                      <VImg
                        v-if="u.avatar"
                        :src="u.avatar"
                      />
                      <VIcon
                        v-else
                        icon="ri-user-line"
                      />
                    </VAvatar>
                    <div class="font-weight-medium">
                      {{ getFullName(u) }}
                    </div>
                  </div>
                </td>
                <td>{{ u.email }}</td>
                <td>{{ u.phone || '—' }}</td>
                <td>
                  <VChip
                    size="small"
                    label
                    color="primary"
                    variant="tonal"
                  >
                    {{ getUserRole(u) }}
                  </VChip>
                </td>
                <td>{{ formatDate(u.last_login_at) }}</td>
                <td>
                  <VChip
                    :color="u.is_active ? 'success' : 'error'"
                    size="small"
                    label
                  >
                    {{ u.is_active ? 'Activo' : 'Bloqueado' }}
                  </VChip>
                </td>
                <td class="text-center">
                  <VBtn
                    icon="ri-edit-line"
                    size="x-small"
                    variant="text"
                    title="Editar"
                    @click="openEdit(u)"
                  />
                  <VBtn
                    :icon="u.is_active ? 'ri-lock-line' : 'ri-lock-unlock-line'"
                    size="x-small"
                    variant="text"
                    :color="u.is_active ? 'warning' : 'success'"
                    :title="u.is_active ? 'Bloquear' : 'Desbloquear'"
                    @click="toggleActive(u)"
                  />
                  <VBtn
                    icon="ri-delete-bin-line"
                    size="x-small"
                    variant="text"
                    color="error"
                    title="Eliminar"
                    @click="remove(u)"
                  />
                </td>
              </tr>
              <tr v-if="!users.length">
                <td
                  colspan="7"
                  class="text-center text-medium-emphasis py-6"
                >
                  No hay usuarios registrados
                </td>
              </tr>
            </tbody>
          </VTable>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Create Dialog -->
    <VCol cols="12">
      <VDialog
        v-model="createDialog"
        max-width="600"
      >
        <VCard>
          <VCardTitle>Nuevo Usuario</VCardTitle>
          <VCardText>
            <div class="d-flex flex-column align-center mb-4">
              <VAvatar
                :color="createForm.avatar ? undefined : 'primary'"
                :variant="createForm.avatar ? undefined : 'tonal'"
                size="80"
              >
                <VImg
                  v-if="createForm.avatar"
                  :src="createForm.avatar"
                />
                <VIcon
                  v-else
                  icon="ri-user-line"
                  size="40"
                />
              </VAvatar>
              <div class="mt-2 d-flex gap-x-2">
                <VBtn
                  size="small"
                  variant="tonal"
                  :loading="createUploading"
                  @click="createAvatarInput?.click()"
                >
                  Subir foto
                </VBtn>
                <VBtn
                  v-if="createForm.avatar"
                  size="small"
                  variant="text"
                  color="error"
                  @click="createForm.avatar = ''"
                >
                  Quitar
                </VBtn>
              </div>
              <input
                ref="createAvatarInput"
                type="file"
                accept="image/*"
                style="display: none"
                @change="onCreateFileChange"
              >
            </div>
            <VAlert
              v-if="createError"
              type="error"
              variant="tonal"
              class="mb-3"
              density="compact"
            >
              {{ createError }}
            </VAlert>
            <VRow>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="createForm.name"
                  label="Nombre"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="createForm.last_name"
                  label="Apellido"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="createForm.email"
                  label="Email"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="createForm.phone"
                  label="Teléfono"
                  hide-details="auto"
                />
              </VCol>
              <VCol cols="12">
                <VTextField
                  v-model="createForm.address"
                  label="Dirección"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="createForm.password"
                  :type="createShowPassword ? 'text' : 'password'"
                  label="Contraseña"
                  :append-inner-icon="createShowPassword ? 'ri-eye-off-line' : 'ri-eye-line'"
                  hide-details="auto"
                  @click:append-inner="createShowPassword = !createShowPassword"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="createForm.password_confirmation"
                  :type="createShowConfirm ? 'text' : 'password'"
                  label="Confirmar contraseña"
                  :append-inner-icon="createShowConfirm ? 'ri-eye-off-line' : 'ri-eye-line'"
                  :error-messages="createPasswordError"
                  @click:append-inner="createShowConfirm = !createShowConfirm"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VSelect
                  v-model="createForm.role"
                  label="Rol"
                  :items="roleOptions"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VSwitch
                  v-model="createForm.is_active"
                  label="Activo"
                />
              </VCol>
            </VRow>
          </VCardText>
          <VCardActions>
            <VSpacer />
            <VBtn
              variant="text"
              @click="createDialog = false"
            >
              Cancelar
            </VBtn>
            <VBtn
              color="primary"
              @click="saveCreate"
            >
              Crear
            </VBtn>
          </VCardActions>
        </VCard>
      </VDialog>
    </VCol>

    <!-- Edit Dialog -->
    <VCol cols="12">
      <VDialog
        v-model="editDialog"
        max-width="600"
      >
        <VCard>
          <VCardTitle>Editar Usuario</VCardTitle>
          <VCardText>
            <div class="d-flex flex-column align-center mb-4">
              <VAvatar
                :color="form.avatar ? undefined : 'primary'"
                :variant="form.avatar ? undefined : 'tonal'"
                size="80"
              >
                <VImg
                  v-if="form.avatar"
                  :src="form.avatar"
                />
                <VIcon
                  v-else
                  icon="ri-user-line"
                  size="40"
                />
              </VAvatar>
              <div class="mt-2 d-flex gap-x-2">
                <VBtn
                  size="small"
                  variant="tonal"
                  :loading="editUploading"
                  @click="editAvatarInput?.click()"
                >
                  Subir foto
                </VBtn>
                <VBtn
                  v-if="form.avatar"
                  size="small"
                  variant="text"
                  color="error"
                  @click="form.avatar = ''"
                >
                  Quitar
                </VBtn>
              </div>
              <input
                ref="editAvatarInput"
                type="file"
                accept="image/*"
                style="display: none"
                @change="onEditFileChange"
              >
            </div>
            <VAlert
              v-if="editError"
              type="error"
              variant="tonal"
              class="mb-3"
              density="compact"
            >
              {{ editError }}
            </VAlert>
            <VRow>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.name"
                  label="Nombre"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.last_name"
                  label="Apellido"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.email"
                  label="Email"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.phone"
                  label="Teléfono"
                  hide-details="auto"
                />
              </VCol>
              <VCol cols="12">
                <VTextField
                  v-model="form.address"
                  label="Dirección"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.password"
                  :type="editShowPassword ? 'text' : 'password'"
                  label="Nueva contraseña (opcional)"
                  :append-inner-icon="editShowPassword ? 'ri-eye-off-line' : 'ri-eye-line'"
                  hide-details="auto"
                  @click:append-inner="editShowPassword = !editShowPassword"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.password_confirmation"
                  :type="editShowConfirm ? 'text' : 'password'"
                  label="Confirmar contraseña"
                  :append-inner-icon="editShowConfirm ? 'ri-eye-off-line' : 'ri-eye-line'"
                  :error-messages="editPasswordError"
                  @click:append-inner="editShowConfirm = !editShowConfirm"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VSelect
                  v-model="form.role"
                  label="Rol"
                  :items="roleOptions"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VSwitch
                  v-model="form.is_active"
                  label="Activo"
                />
              </VCol>
            </VRow>
          </VCardText>
          <VCardActions>
            <VSpacer />
            <VBtn
              variant="text"
              @click="editDialog = false"
            >
              Cancelar
            </VBtn>
            <VBtn
              color="primary"
              @click="save"
            >
              Guardar
            </VBtn>
          </VCardActions>
        </VCard>
      </VDialog>
    </VCol>
  </VRow>
</template>

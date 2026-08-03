<script setup lang="ts">
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

const ability = useAbility()

// TODO: Get type from backend
const userData = useCookie<any>('userData')

const { signOut, getSession } = useAuth()

onMounted(async () => {
  const session = await getSession()
  if (session?.user)
    userData.value = session.user
})

function getRoleName(value: any): string {
  if (!value)
    return 'Admin'
  if (typeof value === 'string')
    return value
  if (Array.isArray(value)) {
    const first = value[0]

    return first ? (typeof first === 'string' ? first : first.name) : 'Admin'
  }

  return value.name || 'Admin'
}

const userRole = computed(() => getRoleName(userData.value?.role || userData.value?.roles))

const fullName = computed(() => {
  const u = userData.value
  if (!u)
    return 'Usuario'

  return [u.name, u.last_name].filter(Boolean).join(' ') || u.fullName || u.username || 'Usuario'
})

async function logout() {
  try {
    await signOut({ redirect: false })

    // Remove "userData" from cookie
    userData.value = null

    // Reset user abilities
    ability.update([])

    navigateTo({ name: 'login' })
  }
  catch (error) {
    throw createError(error)
  }
}

const userProfileList = [
  {
    type: 'navItem',
    icon: 'ri-group-line',
    title: 'Usuarios del Sistema',
    to: { name: 'users' },
  },
  { type: 'divider' },
]
</script>

<template>
  <VBadge
    v-if="userData"
    dot
    bordered
    location="bottom right"
    offset-x="2"
    offset-y="2"
    color="success"
    class="user-profile-badge"
  >
    <VAvatar
      class="cursor-pointer"
      size="38"
      :color="!(userData && userData.avatar) ? 'primary' : undefined"
      :variant="!(userData && userData.avatar) ? 'tonal' : undefined"
    >
      <VImg
        v-if="userData && userData.avatar"
        :src="userData.avatar"
      />
      <VIcon
        v-else
        icon="ri-user-line"
      />

      <!-- SECTION Menu -->
      <VMenu
        activator="parent"
        width="230"
        location="bottom end"
        offset="15px"
      >
        <VList>
          <VListItem class="px-4">
            <div class="d-flex gap-x-2 align-center">
              <VAvatar
                :color="!(userData && userData.avatar) ? 'primary' : undefined"
                :variant="!(userData && userData.avatar) ? 'tonal' : undefined"
              >
                <VImg
                  v-if="userData && userData.avatar"
                  :src="userData.avatar"
                />
                <VIcon
                  v-else
                  icon="ri-user-line"
                />
              </VAvatar>

              <div>
                <div class="text-body-2 font-weight-medium text-high-emphasis">
                  {{ fullName }}
                </div>
                <div class="text-capitalize text-caption text-disabled">
                  {{ userRole }}
                </div>
              </div>
            </div>
          </VListItem>

          <PerfectScrollbar :options="{ wheelPropagation: false }">
            <template
              v-for="item in userProfileList"
              :key="item.title"
            >
              <VListItem
                v-if="item.type === 'navItem'"
                :to="item.to"
                class="px-4"
              >
                <template #prepend>
                  <VIcon
                    :icon="item.icon"
                    size="22"
                  />
                </template>

                <VListItemTitle>{{ item.title }}</VListItemTitle>

                <template
                  v-if="item.chipsProps"
                  #append
                >
                  <VChip
                    v-bind="item.chipsProps"
                    variant="elevated"
                  />
                </template>
              </VListItem>

              <VDivider
                v-else
                class="my-1"
              />
            </template>

            <VListItem class="px-4">
              <VBtn
                block
                color="error"
                size="small"
                append-icon="ri-logout-box-r-line"
                @click="logout"
              >
                Logout
              </VBtn>
            </VListItem>
          </PerfectScrollbar>
        </VList>
      </VMenu>
      <!-- !SECTION -->
    </VAvatar>
  </VBadge>
</template>

<style lang="scss">
.user-profile-badge {
  &.v-badge--bordered.v-badge--dot .v-badge__badge::after {
    color: rgb(var(--v-theme-background));
  }
}
</style>

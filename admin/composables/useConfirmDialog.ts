import { ref, reactive } from 'vue'

interface ConfirmOptions {
  title?: string
  message: string
  confirmText?: string
  cancelText?: string
  color?: string
  icon?: string
}

const dialogVisible = ref(false)
const resolving = ref<((value: boolean) => void) | null>(null)
const options = reactive<ConfirmOptions>({
  title: 'Confirmar',
  message: '',
  confirmText: 'Confirmar',
  cancelText: 'Cancelar',
  color: 'primary',
  icon: '',
})

function confirm(opts: ConfirmOptions): Promise<boolean> {
  return new Promise((resolve) => {
    Object.assign(options, {
      title: opts.title || 'Confirmar',
      message: opts.message,
      confirmText: opts.confirmText || 'Confirmar',
      cancelText: opts.cancelText || 'Cancelar',
      color: opts.color || 'primary',
      icon: opts.icon || '',
    })
    resolving.value = resolve
    dialogVisible.value = true
  })
}

function onConfirm() {
  dialogVisible.value = false
  resolving.value?.(true)
}

function onCancel() {
  dialogVisible.value = false
  resolving.value?.(false)
}

export function useConfirmDialog() {
  return {
    dialogVisible,
    options,
    confirm,
    onConfirm,
    onCancel,
  }
}

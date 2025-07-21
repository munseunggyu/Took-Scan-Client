import type { RealDocument } from '@/api/orders'
import { useFieldArray, useForm } from 'react-hook-form'

interface OrderFormData {
  documents: RealDocument[]
}

export const useDocumentEdit = () => {
  const methods = useForm<OrderFormData>({
    defaultValues: {
      documents: [],
    },
  })

  const { fields, remove, append } = useFieldArray({
    control: methods.control,
    name: 'documents',
  })

  const documentValues = methods.watch('documents')

  const handleDocumentRemove = (index: number) => {
    remove(index)
  }

  const handleAddDocument = () => {
    append({
      id: Number(new Date().getTime()),
      is_ocr_enabled: false,
      name: '',
      page_count: 0,
      recovery_option: 'DISCARD',
      page_price: 0,
      recovery_option_price: 0,
      ocr_price: 0,
      pdfs: [],
      total_price: 0,
    })
  }

  return {
    methods,
    documentFields: fields,
    handleDocumentRemove,
    handleAddDocument,
    documentValues,
  }
}

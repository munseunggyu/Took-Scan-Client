import { usePutDocuments, type RealDocument } from '@/api/orders'
import { useFieldArray, useForm } from 'react-hook-form'

export interface OrderFormData {
  documents: RealDocument[]
  payment_info: {
    is_one_day_scan: boolean
    delivery_price: number
  }
}

export const useDocumentEdit = ({ orderId }: { orderId: string }) => {
  const { mutateAsync: putDocuments } = usePutDocuments()
  const methods = useForm<OrderFormData>({
    defaultValues: {
      documents: [],
      payment_info: {
        is_one_day_scan: false,
        delivery_price: 0,
      },
    },
  })

  const { fields, remove, append } = useFieldArray({
    control: methods.control,
    name: 'documents',
  })

  const documentValues = methods.watch('documents')
  const paymentInfo = methods.watch('payment_info')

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

  const handleDocumentSubmit = async () => {
    await putDocuments({
      orderId,
      documents: documentValues.map((document) => {
        // id 제거
        if (document.id && typeof document.id === 'number') {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { id, is_ocr_enabled, ...documentWithoutId } = document
          return {
            ...documentWithoutId,
            is_ocr_enabled:
              (is_ocr_enabled as unknown) === 'true' ? true : false,
          }
        }
        return {
          ...document,
          is_ocr_enabled:
            (document.is_ocr_enabled as unknown) === 'true' ? true : false,
        }
      }) as RealDocument[],
      isOneDayScan: paymentInfo.is_one_day_scan,
      delivery_price: paymentInfo.delivery_price,
    })
  }

  return {
    methods,
    documentFields: fields,
    handleDocumentRemove,
    handleAddDocument,
    documentValues,
    handleDocumentSubmit,
  }
}

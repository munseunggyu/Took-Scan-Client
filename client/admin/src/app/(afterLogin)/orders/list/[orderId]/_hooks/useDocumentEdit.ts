import { usePutDocuments, type RealDocument } from '@/api/orders'
import type { UseFormReturn } from 'react-hook-form'
import { useFieldArray } from 'react-hook-form'
import type { OrderFormData } from '../_components'

export const useDocumentEdit = ({
  orderId,
  methods,
}: {
  orderId: string
  methods: UseFormReturn<OrderFormData>
}) => {
  const { mutateAsync: putDocuments } = usePutDocuments()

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
              (is_ocr_enabled as unknown) === 'true' || is_ocr_enabled === true
                ? true
                : false,
          }
        }

        return {
          ...document,
          is_ocr_enabled:
            (document.is_ocr_enabled as unknown) === 'true' ||
            document.is_ocr_enabled === true
              ? true
              : false,
        }
      }) as RealDocument[],
      isOneDayScan:
        paymentInfo.is_one_day_scan === true ||
        (paymentInfo.is_one_day_scan as unknown) === 'true',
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

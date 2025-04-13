"use client";

import { hasNonDropBooks } from "@/app/(nonRoot)/apply/_utils/calculateBookPrice";
import type { Books, ShippingInfo as ShippingInfoType } from "@/types/book";
import {
  Button,
  InputField,
  SearchAddress,
  TitleLabel,
} from "@tookscan/components";
import { useModal } from "@tookscan/hooks";
import { useCallback } from "react";

interface AddressSectionProps {
  shippingInfo: ShippingInfoType;
  handleChange: (key: keyof ShippingInfoType, value: string) => void;
  context: {
    books: Books[];
  };
}

export function AddressSection({
  shippingInfo,
  handleChange,
  context,
}: AddressSectionProps) {
  const { openModal, closeModal } = useModal();

  // 주소 검색 모달
  const handleSearchAddress = useCallback(() => {
    openModal(
      <SearchAddress
        closeModal={closeModal}
        onChange={(e) => handleChange('address', e.target.value)}
      />,
    )
  }, [openModal, closeModal, handleChange])

  if (!hasNonDropBooks(context.books)) {
    return null;
  }

  return (
    <>
      <TitleLabel
        size="lg"
        type="required"
        title="주소"
        description="스캔 완료 후 책을 돌려받을 주소"
      />
      <div className="flex flex-row gap-2">
        <InputField
          type="simple"
          value={shippingInfo.address}
          onChange={() => {}}
          placeholder="주소"
          disabled
        />
        <Button size="md" className="px-6 py-3" onClick={handleSearchAddress}>
          주소 검색
        </Button>
      </div>

      <InputField
        type="simple"
        value={shippingInfo.addressDetail}
        onChange={(e) => handleChange("addressDetail", e.target.value)}
        placeholder="아파트 동/호수 등"
      />
    </>
  );
}

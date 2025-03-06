'use client'
import { fetchTerms } from '@/api';
import type { Term, TermsType } from '@/types';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import TermsItem from './TermsItem';

interface Props {
  type: TermsType
  isEditMode: boolean
}

const TermsContainer = ({type, isEditMode}: Props) => {
  const centerStyle = 'flex flex-1 justify-center items-center'

  const { data, isLoading } = useQuery({
    queryKey: [type + '_Terms'],
    queryFn: () => {
      return fetchTerms(type)
    },
    staleTime: 20 * 1000,
  })

  const [termsData, setTermsData] = useState<Term[] | null>(null)

  const handleUpdateTermsData = () => {
    
  }


  useEffect(() => {
    if(data && data.success) {
      setTermsData(data.data.terms.map((item, idx) => ({
        ...item,
        index: idx + 1
      })))
    }
  }, [data])

  if(isLoading) return <div className={centerStyle}>Loading...</div>

  return (
    <div className='flex-1 mt-0' style={{
      marginTop: 0
    }}>
      {
        termsData?.map(term => <ul key={term.id}>
          <li>
            <TermsItem term={term} isEditMode={isEditMode}
            handleUpdateTermsData={handleUpdateTermsData}
            />
          </li>
        </ul>)
      }
    </div>
  )
}

export default TermsContainer
import React, { useEffect, useState } from 'react'
import ReactPaginateImport from 'react-paginate'
import axios from 'axios'
import Card from './Card'
import Flex from './Flex'

const ReactPaginate = ReactPaginateImport.default || ReactPaginateImport

function Items({ currentItems }) {
  return (
    <Flex className="flex-wrap items-center justify-between gap-4">
      {currentItems.map((item) => (
        <div key={item.id}>
          <Card
            rating={item.reviews.length}
            title={item.title}
            image={item.thumbnail}
            sellprice={item.price}
            regularprice={(item.price / (1 - item.discountPercentage / 100)).toFixed(2)}
            badge={`-${Math.round(item.discountPercentage)}%`}
          />
        </div>
      ))}
    </Flex>
  )
}

function PaginatedItems({ itemsPerPage }) {
  const [alldata, setAlldata] = useState([])
  const [itemOffset, setItemOffset] = useState(0)

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await axios.get('https://dummyjson.com/products')
        setAlldata(response.data.products)
      } catch (error) {
        console.log(error)
      }
    }
    getProducts()
  }, [])

  const currentItems = alldata.slice(itemOffset, itemOffset + itemsPerPage)
  const pageCount = Math.ceil(alldata.length / itemsPerPage)

  const handlePageClick = (event) => {
    setItemOffset(event.selected * itemsPerPage)
  }

  return (
    <div className="w-full">
      <Items currentItems={currentItems} />
      <ReactPaginate
        breakLabel="..."
        nextLabel="next >"
        previousLabel="< previous"
        onPageChange={handlePageClick}
        pageRangeDisplayed={5}
        pageCount={pageCount}
        renderOnZeroPageCount={null}
        containerClassName="flex gap-3 mt-8"
        pageLinkClassName="px-3 py-1 border rounded cursor-pointer"
        activeLinkClassName="bg-green-800 text-white"
        previousLinkClassName="px-3 py-1 cursor-pointer"
        nextLinkClassName="px-3 py-1 cursor-pointer"
      />
    </div>
  )
}

export default PaginatedItems
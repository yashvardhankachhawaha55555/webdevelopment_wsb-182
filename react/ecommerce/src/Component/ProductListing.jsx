import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router';
import Cards from './Cards';

export default function ProductListing() {
    const [products, setProducts] = useState([]);
    const params = useParams();
    useEffect(() => {
        axios.get(`https://dummyjson.com/products/category/${params.category}`)
            .then((result) => {
                setProducts(result.data.products)
            }
            )
            .catch(() => {

            })
    }, [params]);

    return (
        <>
            <div className='container-fluid'>
                <div className='container'>
                    <div className='row text-center p-4'>
                        <h1>Products Listings</h1>
                    </div>
                    <div className='row row-gap-3'>
                        {
                            products.map((v, i) => {
                                return (<Cards key={i} product={v} />)
                            })
                        }
                    </div>

                </div>
            </div>
        </>
    )
}

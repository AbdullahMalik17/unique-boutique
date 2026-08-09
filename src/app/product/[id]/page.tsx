'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Share2, Check, Truck, RotateCcw, Tag, Minus, Plus } from 'lucide-react';
import { getProductById } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { ZoomImage } from '@/components/ZoomImage';
import { useCart } from '@/contexts/CartContext';

import { useToast } from '@/components/ui/Toast';

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  const product = getProductById(productId);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif text-charcoal mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">The product you&apos;re looking for doesn&apos;t exist.</p>
          <Button href="/shop">Back to Shop</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    showToast('Added to Cart', `${quantity}x ${product.name} added to your shopping bag.`);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": product.images.map(img => `${process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique.pk'}${img}`),
    "description": product.description,
    "sku": product.designNumber || product.id,
    "brand": {
      "@type": "Brand",
      "name": "Unique Boutique"
    },
    "offers": {
      "@type": "Offer",
      "url": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique.pk'}/product/${product.id}`,
      "priceCurrency": "PKR",
      "price": product.price,
      "availability": product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "itemCondition": "https://schema.org/NewCondition",
      "seller": {
        "@type": "Organization",
        "name": "Unique Boutique"
      }
    },
    "category": product.category,
    "material": product.fabric,
    "color": product.color,
    "size": product.size,
    "additionalProperty": [
      {
        "@type": "PropertyValue",
        "name": "Work Type",
        "value": product.workType || capitalize(product.category)
      },
      {
        "@type": "PropertyValue",
        "name": "Occasion",
        "value": product.occasion
      },
      {
        "@type": "PropertyValue",
        "name": "Collection",
        "value": product.collection
      },
      {
        "@type": "PropertyValue",
        "name": "Made In",
        "value": product.madeIn
      },
      {
        "@type": "PropertyValue",
        "name": "Dispatch Time",
        "value": product.dispatchTime
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": process.env.NEXT_PUBLIC_SITE_URL || "https://uniqueboutique.pk"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Shop",
        "item": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique.pk'}/shop`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": product.name,
        "item": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique.pk'}/product/${product.id}`
      }
    ]
  };

  return (
    <main className="min-h-screen pt-20 pb-20">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </head>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="py-4 text-sm">
          <ol className="flex items-center space-x-2 text-gray-600">
            <li><a href="/" className="hover:text-gold">Home</a></li>
            <li>/</li>
            <li><a href="/shop" className="hover:text-gold">Shop</a></li>
            <li>/</li>
            <li className="text-charcoal">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ZoomImage src={product.images[0]} alt={product.name} />
            
            {/* Thumbnail Images */}
            <div className="flex space-x-4 mt-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-sm overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-gold' : 'border-transparent'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} - View ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Category & Title */}
            <div>
              <span className="text-gold font-medium text-sm uppercase tracking-wider">
                {product.category} Collection
              </span>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mt-2 mb-4">
                {product.name}
              </h1>
              <p className="text-3xl font-semibold text-charcoal">
                PKR {product.price.toLocaleString()}
              </p>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center">
                  <span className="text-lg">🧵</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Fabric</p>
                  <p className="font-medium text-charcoal">{product.fabric}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center">
                  <span className="text-lg">✨</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Work Type</p>
                  <p className="font-medium text-charcoal">{product.workType || `${capitalize(product.category)} Embroidery`}</p>
                </div>
              </div>

              {product.color && (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center">
                    <span className="text-lg">🎨</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Color</p>
                    <p className="font-medium text-charcoal">{product.color}</p>
                  </div>
                </div>
              )}

              {product.size && (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center">
                    <span className="text-lg">📏</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Size</p>
                    <p className="font-medium text-charcoal">{product.size}</p>
                  </div>
                </div>
              )}

              {product.occasion && (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center">
                    <span className="text-lg">🎉</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Occasion</p>
                    <p className="font-medium text-charcoal">{product.occasion}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center">
                  <span className="text-lg">🧼</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Care Instructions</p>
                  <p className="font-medium text-charcoal">{product.careInstructions}</p>
                </div>
              </div>
            </div>

            {/* Stock Status */}
            <div className={`flex items-center space-x-2 ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
              {product.inStock ? (
                <>
                  <Check className="w-5 h-5" />
                  <span className="font-medium">In Stock</span>
                </>
              ) : (
                <>
                  <span className="font-medium">Out of Stock</span>
                </>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            {product.inStock && (
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <label className="font-medium text-charcoal">Quantity:</label>
                  <div className="flex items-center border-2 border-charcoal/20 rounded-md">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-charcoal hover:bg-cream transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-6 py-2 font-medium text-charcoal min-w-[3rem] text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 text-charcoal hover:bg-cream transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={handleAddToCart}
                    variant={addedToCart ? 'secondary' : 'primary'}
                    size="lg"
                    className="flex-1"
                  >
                    {addedToCart ? (
                      <>
                        <Check className="w-5 h-5 mr-2" />
                        Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5 mr-2" />
                        Add to Cart
                      </>
                    )}
                  </Button>
                  <Button variant="outline" size="lg">
                    <Heart className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" size="lg">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            )}

            {/* Extra Details */}
            {(product.designNumber || product.collection || product.dispatchTime) && (
              <div className="border-t pt-6 space-y-4">
                {product.designNumber && (
                  <div className="flex items-center space-x-3">
                    <Tag className="w-5 h-5 text-gold" />
                    <div>
                      <p className="text-sm text-gray-500">Design Number</p>
                      <p className="font-medium text-charcoal">{product.designNumber}</p>
                    </div>
                  </div>
                )}
                
                {product.collection && (
                  <div className="flex items-center space-x-3">
                    <Tag className="w-5 h-5 text-gold" />
                    <div>
                      <p className="text-sm text-gray-500">Collection</p>
                      <p className="font-medium text-charcoal">{product.collection}</p>
                    </div>
                  </div>
                )}
                
                {product.dispatchTime && (
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm text-gray-500">Dispatch Time</p>
                      <p className="font-medium text-charcoal">{product.dispatchTime}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Additional Info */}
            <div className="border-t pt-6 space-y-4">
              <div className="flex items-start space-x-3 text-sm">
                <Truck className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-charcoal">Nationwide Delivery</p>
                  <p className="text-gray-600">Ships across Pakistan within 3-5 business days</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm">
                <RotateCcw className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-charcoal">Easy Returns</p>
                  <p className="text-gray-600">7-day return policy for unused items</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

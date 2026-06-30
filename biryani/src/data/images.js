import biryani1 from '../assets/biryani1.jpg'
import biryani2 from '../assets/biryani2.jpg'
import biryani3 from '../assets/biryani3.jpg'
import biryani4 from '../assets/biryani4.jpg'
import biryani5 from '../assets/biryani5.jpg'
import biryani6 from '../assets/biryani6.jpg'

export const heroImage = biryani1

export const BIRYANI_PHOTOS = [
  {
    id: 'hyderabadi-chicken',
    name: 'Hyderabadi Chicken Biryani',
    price: 14.99,
    image: biryani1,
  },
  {
    id: 'lucknowi-mutton',
    name: 'Lucknowi Mutton Biryani',
    price: 17.99,
    image: biryani2,
  },
  {
    id: 'chicken-65-biryani',
    name: 'Chicken 65 Biryani',
    price: 13.99,
    image: biryani3,
  },
  {
    id: 'mutton-shank',
    name: 'Mutton Shank Biryani',
    price: 18.99,
    image: biryani4,
  },
  {
    id: 'kolkata-fish',
    name: 'Kolkata Fish Biryani',
    price: 15.99,
    image: biryani5,
  },
  {
    id: 'veg-dum',
    name: 'Vegetable Dum Biryani',
    price: 11.99,
    image: biryani6,
  },
]

const imageMap = Object.fromEntries(BIRYANI_PHOTOS.map((p) => [p.id, p.image]))

export function getDishImage(menuId) {
  return imageMap[menuId] ?? null
}

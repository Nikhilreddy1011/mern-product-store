import monoose from 'mongoose';

const productSchema = new monoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    },
},{
    timestamps: true
});

const Product = monoose.model('Product', productSchema);
export default Product;

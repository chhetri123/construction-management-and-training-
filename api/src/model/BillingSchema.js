const mongoose= require("mongoose")
const { BILLING } = require("../constraint")

const billingSchema= new mongoose.Schema({
    product_name:{type:String},
    amount:{type:String},
    discount:{type:String},
    currency:{type:String},
    status:{type:String,enum:BILLING.STATUS},
    payment_mode:{type:String,enum:BILLING.PAYMENT_MODE},
    coupen_code:{type:String},
    transaction_id:{type:String},
    payment_receipt_url:{type:String},
    payme_reference_id:{type:String},
    payme_payment_status:{type:String},
    paid_at:{type:Date}
},{timestamps:true})


module.exports= mongoose.model("Billing",billingSchema)
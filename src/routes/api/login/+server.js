import { error, json } from '@sveltejs/kit';
import { connectDB } from '$lib/db';
import { v4 as uuidv4 } from 'uuid';


function generateOTP(length = 6) {
    let digits = '0123456789';
    let otp = '';
    for (let i = 0; i < length; i++) {
        otp += digits[Math.floor(Math.random() * 10)];
    }
    return otp;
}
export async function GET ({ params,url }) {
    try{
        const mobileNo = url.searchParams.get('mobileNo')
        const db = await connectDB()
        const collection = db.collection('otpInfo')

        const randomNumber = generateOTP(4)
        const id = uuidv4();
        const data = { mobileNo, otp: randomNumber, id }    
        const result = await collection.insertOne(data)
        console.log(result) 
        return json({error:0,errorMsg:"",data})
    }catch(e){
        console.log('error in get',e);
        return json({error:-1,errorMsg:e})
    }
}

export async function POST ({request,url}) {
    try {
        const db = await connectDB()
        let {mobileNo,id,otp} = await request.json()
        let result = await db.collection('otpInfo').findOne({mobileNo,id,otp})
        console.log(result)
        if(!result) return json({error:-1,errorMsg:'Invalid OTP'})
        let checkMobileNo = await db.collection('login').findOne({mobileNo})
        if(!checkMobileNo){
        result = await db.collection('login').insertOne({mobileNo,id,})
        }
        return json({error:0,errorMsg:"",login:true})

    } catch (error) {
        console.log('error in post',error);
        return json({error:-1,errorMsg:error})
    }
}
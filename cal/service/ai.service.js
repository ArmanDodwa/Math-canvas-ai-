import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from 'fs'
import sharp from "sharp";

const genAi = new GoogleGenerativeAI(process.env.AI_KEY);

const model = genAi.getGenerativeModel({
    model: 'gemini-1.5-flash',
    systemInstruction: `
    You are an expert AI that analyzes images and provides accurate and concise descriptions.
  `,
});

export const processImage = async (imageBuffer) => {
    try {
        const processedImageBuffer = await sharp(imageBuffer)
            .resize(500) // Resize for faster processing (optional)
            .toFormat('jpeg') // Ensure the image is in JPEG format
            .toBuffer();

        const imageBase64 = processedImageBuffer.toString('base64');

        console.log("Base64 Image Length:", imageBase64.length);
        console.log("Base64 Image Sample:", imageBase64.substring(0, 100));

        if (!imageBase64 || imageBase64.length === 0) {
            throw new Error("Image base64 conversion failed.");
        }

        const imageBase64WithPrefix = `data:image/jpeg;base64,${imageBase64}`;

        // Log the base64 string with prefix for validation
        console.log("Base64 Image with Prefix:", imageBase64WithPrefix);

        const content = [{
            imageContent: imageBase64WithPrefix,
            prompt: "Describe the contents of this image.",
        }];
        console.log("Content being passed to generateContent:", content);

        
        if (!content[0].imageContent) {
            throw new Error("Image content is not valid.");
        }

        // if (!Array.isArray(content) || content.length === 0 || !content[0].imageContent) {
        //     throw new Error("Image content is not valid.");
        // }

        //   if (!Array.isArray(content)) {
        //     throw new Error("Content must be an array.");
        //   }

        const result = await model.generateContent({
            content
        });

        if (result && result.response && result.response.text) {
            console.log("API Result:", result);
            return result.response.text;
        } else {
            throw new Error("Failed to retrieve valid response from API.");
        }

        
        // return result.response.text();

    } catch (error) {
        console.log("service file error", error)
        throw new Error("Failed to process the image.");

    }
}

export default { processImage }
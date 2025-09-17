import { InferenceClient } from "@huggingface/inference";

const HF_TOKEN = process.env.REACT_APP_HF_TOKEN;

export const hf = new InferenceClient(HF_TOKEN);

// This file provides backward compatibility for the generateImage function
// by re-exporting generateImageCore with the old names

export {
  generateImageCore as generateImage,
  generateImageCoreArgs as GenerateImageArgs,
  GenerateImageCoreArgs,
  generateImageCoreToolDefinition as generateImageToolDefinition
} from "./generateImageCore.js";
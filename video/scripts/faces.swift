// Faces in an image, found by macOS's Vision framework.
//
//   faces <image> → JSON { "width": 1456, "height": 816, "faces": [{ "x": 0.52, "y": 0.2, "w": 0.18, "h": 0.33, "confidence": 0.8 }, …] }
//
// x, y, w and h are fractions of the image, top-left origin: a face's left edge, top edge,
// width and height (y and h from the top, as the image itself is laid out). The video
// backdrop pans across the article's cover behind named players, and a face there reads
// as that player's portrait, so render.mjs keeps the pan clear of every face found (it
// reads x and w only). In likeness mode (src/portrait.mjs) the same boxes are the auto
// box and the cross-check for a named player's own image; Vision stops at the hairline
// and can miss an open-mouthed chin, so hand-marked boxes in the data win.
import Foundation
import ImageIO
import Vision

guard CommandLine.arguments.count == 2 else {
  FileHandle.standardError.write("usage: faces <image>\n".data(using: .utf8)!)
  exit(1)
}
let url = URL(fileURLWithPath: CommandLine.arguments[1])
let request = VNDetectFaceRectanglesRequest()
do {
  try VNImageRequestHandler(url: url, options: [:]).perform([request])
} catch {
  FileHandle.standardError.write("Vision failed: \(error)\n".data(using: .utf8)!)
  exit(1)
}
let faces = (request.results ?? []).map { f -> [String: Double] in
  let b = f.boundingBox  // Vision: normalised, bottom-left origin
  return ["x": Double(b.minX), "y": Double(1 - b.maxY), "w": Double(b.width), "h": Double(b.height),
          "confidence": Double(f.confidence)]
}
let props = CGImageSourceCreateWithURL(url as CFURL, nil).flatMap { CGImageSourceCopyPropertiesAtIndex($0, 0, nil) } as? [CFString: Any]
let out: [String: Any] = [
  "width": props?[kCGImagePropertyPixelWidth] as? Int ?? 0,
  "height": props?[kCGImagePropertyPixelHeight] as? Int ?? 0,
  "faces": faces,
]
let json = try JSONSerialization.data(withJSONObject: out, options: [.sortedKeys])
print(String(data: json, encoding: .utf8)!)

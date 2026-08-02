export type Note = {
  title: string;
  summary: string;
  body: string[];
  tags: string[];
  status?: string;
};

export const notes: Note[] = [
  {
    title: "Building a Pixel-Based Color Detection Bot with Arduino",
    summary:
      "A personal exploration of computer vision and hardware automation outside of typical backend work.",
    body: [
      "The bot captures a defined region of the screen at a custom resolution using a bit-block image transfer (BitBlt), then scans the captured pixels for a target RGB color range.",
      "When a match is found within a set tolerance, the Arduino microcontroller triggers an automated response.",
      "Currently extending this into AI-based object detection to move beyond simple color matching, aiming to improve accuracy in more visually complex scenes.",
    ],
    tags: ["Arduino", "Computer Vision", "Pixel Detection", "AI / Object Detection"],
    status: "Actively improving",
  },
];

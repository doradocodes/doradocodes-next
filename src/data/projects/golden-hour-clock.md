---
slug: golden-hour-clock
name: Golden Hour Clock (2023)
type: creative
imageUrl: 5W3A7311.jpg
---

*Golden Hour Clock* is a physically computing project, displaying time using colors.

## Background

The *Golden Hour Clock* began as a project to explore the concept of time. I was interested in the idea of time being a human construct, and how we perceive time. I wanted to create a clock that would display time in a way that was not numerical, but rather, in a way that was more natural and intuitive. I was inspired by the idea of the golden hour, a period shortly after sunrise or before sunset during which daylight is redder and softer than when the Sun is higher in the sky. I wanted to create a clock that would display time using colors, and the colors would change depending on the time of day. After the sun set, the clock would display partially in a dark blue color, depending on the phase of the moon.

## Design

I began ideating the clock through sketching. I wanted the clock to have a minimalist shape that had LEDs behind it, bouncing the light against the wall it hung on. I wanted a soft, ambient light that felt pleasing to look at.

![](/assets/IMG_0023.jpeg)
![](/assets/IMG_0024.jpeg)

## Technical Details

The clock face is made of acrylic, with a NeoPixel strip wrapped behind it. Controlling the NeoPixels is an Arduino Nano IoT 33. Using the library, [WiFiNINA](https://www.arduino.cc/reference/en/libraries/wifinina/), the Arduino connects to the internet and gets the current time from the NTP server. Using the Arduino's current location, the library, [sunset](https://www.arduino.cc/reference/en/libraries/sunset/), to get the time of sunrise and sunset, the Arduino then converts the time into a color value, and sends the color value to the NeoPixels. The clock is powered by a 5V 2A power supply.

![](/assets/golden_hour.jpeg)
![](/assets/D96D26FF-0452-45F3-8EF2-8D0004525108.jpeg)

## Final Result

![](/assets/5W3A7301.jpg)
![](/assets/5W3A7308.jpg)
![](/assets/5W3A7311.jpg)
![](/assets/5W3A7313.jpg)

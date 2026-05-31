
export const creativeProjects = {
    'unnetworked-camera': {
        name: 'The Un-networked Camera (2024)',
        imageUrl: 'eink_camera_00002.jpg',
        summary: <p>
            The Un-networked Camera is the next series of the Digital-Analog Camera project. Mimicking a Polaroid
            camera, the Un-networked Camera is a digital camera that prints photos on an e-ink screen.
        </p>,
        sections: [
            {
                title: 'Background',
                content: <div>
                    <p>
                        E-ink has always been a really interesting and exciting technology for me, ever since I saw a
                        Kindle for the first time. The matte quality really captured the essence of paper, which was so
                        different from all other kinds of devices at the time. It took me a long time before I was able
                        to have enough money to acquire my own Kindle, and I was obsessed with it. From my original
                        thesis project, my intention with the camera was to replicate the experience of using a film
                        camera, much like e-ink displays attempt to replicate the experience of paper. Therefore, I
                        think it would be interesting to combine the two-—a digital camera that can replicate the
                        experience of shooting with a instant camera. The device would take pictures using the Raspberry
                        Pi camera and display it on the e-ink display. The picture would (likely) stay on the screen
                        until the next image is captured, giving you both a sense of excitement of seeing a photo
                        instantly, but then gives the bittersweet feeling when you realize that you would never see the
                        photo again. Or, perhaps, the images could be stored in the device and you could view those
                        previous images,
                        but only on that device. The idea would be that the photos taken on the camera could only live
                        in the camera and nowhere else, becoming a kind of time capsule.
                    </p>
                </div>
            },
            {
                title: 'Technical Details',
                content: <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                        <img src="/assets/eink_camera_00001.jpg" alt="eink camera"/>
                        <p>
                            The camera is built using a Raspberry Pi Zero W, a Raspberry Pi camera module, and a 2.13
                            inch Waveshare e-ink display. It is housed in a 3D printed case that is designed to mimic
                            the look and feel of a Polaroid camera. The camera is powered by a 1200mAh LiPo battery,
                            which is charged via a micro USB port. The Python script runs as soon as the Pi is powered
                            on. It is controlled using a single button, which is used to take photos.
                            Once the image is captured, the image takes a few seconds to appear (or "develop") and is
                            displayed on the screen for 7 seconds before it disappears. The intention is to invoke a
                            sense of anticipation and nostalgia, the prior being the excitement of seeing a photo
                            develop, and the latter being the bittersweet feeling of knowing that the photo will
                            disappear.
                        </p>
                        <img src="/assets/IMG_8240.jpeg" alt="eink camera"/>
                        <img src="/assets/IMG_8241.jpeg" alt="eink camera"/>
                    </div>
                </div>
            },
            // {
            //     title: 'Code',
            //     content: <pre>
            //
            //     </pre>
            // },
            {
                title: 'Final Result',
                content: <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                    <img src="/assets/eink_camera_00005.jpg" alt="eink camera"/>
                    <img src="/assets/eink_camera_00006.jpg" alt="eink camera"/>
                    <img src="/assets/eink_camera_00008.jpg" alt="eink camera"/>
                    <img src="/assets/eink_camera_00009.jpg" alt="eink camera"/>
                </div>
            }
        ],
    },
    'merging-worlds': {
        name: 'Merging Worlds: bridging analog and digital photography (2023)',
        imageUrl: 'thesis_cover.jpg',
        summary: <p>Inspired by my personal experiences as a software engineer and analog photographer, this project is
            a personally crafted camera that blends the tactile charm of analog photography with discreet incorporation
            of digital features.</p>,
        link: <a target="_blank" href='https://merging-worlds.onrender.com/'>Demo</a>,
        sections: [
            {
                content: <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                        <img src="/assets/093A5771.jpg" alt="1"/>
                        <img src="/assets/093A5788.jpg" alt="2"/>
                    </div>
                </div>
            },
            {
                title: 'Background',
                content: <div>
                    <p>This project originated from my desire to merge two significant aspects of my life: analog
                        photography and software development. Additionally, I aimed to critically examine and enhance
                        the role of social media in sharing photography work. As an online photographer, particularly on
                        platforms like Instagram, I have experienced frustration and discouragement due to the
                        competitive nature of social media algorithms.</p>
                    <p>During the research phase, I broke down the aspects of photography into three parts:
                        photograph-making, photograph-sharing, and photograph-consuming. I explored each of these areas
                        by reading books, prototyping ideas, and reflecting on my own experiences.</p>
                    <p>In the photograph-making phase of my research, I read books from the Ansel Adams Photography
                        Photography Series, which includes The Camera, The Negative, and The Print. Published in the
                        1950s, each book of the series is a deep dive into the technical aspects of analog photography.
                        The descriptions and diagrams from these books helped me envision the mechanics of an analog
                        camera, and gave me ideas on how to incorporate them into my design.</p>
                    <p>In the photograph-sharing phase of my research, I turned to "The Social Photo" by Nathan
                        Jurgenson. Jurgenson's thought-provoking insights shed light on the impact of social media on
                        our understanding and engagement with photography. He delves into topics such as the
                        transformation of images into data, the rise of the "selfie," and the construction of identity
                        in the digital age. Drawing from Jurgenson's perspectives, I critically examined the role of
                        social media platforms, particularly Instagram, in shaping the perception and value of
                        photographic work. His work inspired me to challenge the constraints of algorithmic validation
                        and explore alternative modes of sharing and experiencing photography. A particular quote that
                        resonated with me was, “In the age of digital abundance, photography desperately needs this
                        introduction of intentional and assured morality, so that some photos can become immortal
                        again.”</p>
                    <p>During the photograph-consuming phase of my research, I ventured beyond theoretical readings and
                        engaged in practical exploration. I examined online photography communities, and analyzed the
                        behavior and preferences of social media users. This immersive approach enabled me to gain a
                        nuanced understanding of the ways in which individuals engage with and derive meaning from
                        photographs in the digital realm.</p>
                    <p>Based on my research and personal insights, I set out to create a camera that combines the charm
                        of analog photography with modern digital features. Taking inspiration from the wisdom of Ansel
                        Adams and the thought-provoking ideas of Nathan Jurgenson, I aimed to design a tool that helps
                        people connect more deeply with the art of photography and breaks away from the usual ways of
                        sharing images online.</p>
                    <p>By incorporating the workings of analog cameras into my design, I aimed to provide photographers
                        with a hands-on and immersive experience. At the same time, I ventured into fresh approaches for
                        sharing my work online, steering away from the controlled and algorithm-dependent nature of
                        mainstream platforms. Drawing inspiration from Jurgenson's insights on social media and the
                        formation of identity, I envisioned a digital realm that embraces genuineness and fosters deeper
                        connections with photography.</p>
                </div>,
            },
            {
                title: 'Technical Details',
                content: <div>
                    <p>This project provided an invaluable opportunity for me to acquire new skill sets that I had long
                        desired to learn. It began with sketching and constructing an initial cardboard prototype to
                        verify the technical feasibility of the waist-level viewfinder mechanics. Progressing further, I
                        utilized a laser cutter to craft a refined prototype with an acrylic body. I delved into working
                        with a Raspberry Pi, gaining proficiency in flashing an OS on an SD card and scripting in Python
                        to facilitate image capture with a Raspberry Pi camera module. By the culmination of the spring
                        semester, I had a fully functional prototype that enabled outdoor shooting.</p>
                    <p>During the subsequent summer term, my primary focus revolved around mastering the art of 3D
                        printing to create a more polished camera body. I used Fusion 360 to create precise 3D models,
                        which I materialized using a 3D printer. Upon the completion of the 3D printed prototype, I
                        proceeded to construct a server that uploaded images directly to my dedicated website. Utilizing
                        HTML, CSS, and Javascript, I built the website and incorporated the Greensock animation
                        library.</p>
                </div>
            },
            {
                title: 'Conclusion',
                content: <div>
                    <p>This project represents a deeply personal exploration that intertwines the realms of analog
                        photography and software development. It has allowed me to challenge the limitations imposed by
                        social media and algorithmic validation, encouraging a more authentic and meaningful engagement
                        with photography. By fusing the tactile charm of analog photography with discreet digital
                        integration, I have sought to bridge the gap between past and present, tradition and
                        innovation.</p>

                    <p>Throughout this journey, I have ventured into uncharted territories, acquiring new skills in
                        prototyping, 3D printing, and programming. The process has been one of growth, as I delved into
                        the technical aspects of camera mechanics, expanded my knowledge of photography theory, and
                        explored the psychology of sharing work on social media.</p>

                    <p>Moreover, this project has fostered a deeper understanding of the multifaceted nature of passions
                        and the boundless possibilities that emerge when we break free from predefined boundaries. It
                        serves as a testament to the power of embracing our diverse interests and uncovering new avenues
                        for creative expression.</p>

                    <p>As I embark on the next phase of this project, I look forward to further refining my camera
                        design, experimenting with different techniques, and continuing to challenge the conventions of
                        digital photography. Ultimately, my goal is to inspire others to explore their own passions,
                        break down barriers, and find unique ways to express themselves creatively in an ever-evolving
                        digital landscape.</p>

                    <p>This project is a testament to the transformative potential of embracing our passions, blurring
                        boundaries, and forging new paths of artistic exploration. It is a reminder that our journey of
                        self-discovery and creative expression is an ongoing process, one that continues to unfold with
                        each new endeavor.</p>
                    <video src="/assets/thesis_demo_final.mp4" controls/>

                    <iframe src="https://player.vimeo.com/video/929108201?h=ace26168c7" width="100%" height="360"
                            style={{marginTop: '50px'}}
                            frameBorder="0" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen></iframe>
                </div>
            },
            {
                title: 'Project References',
                content: <div>
                    <ul>
                        <li>
                            Adams, Ansel. The Camera. Bulfinch, 1995. This book is a high level overview of different
                            types of cameras and their mechanics. I plan to use this to understand how analog cameras
                            work in order to experiment with creating my own.
                        </li>
                        <li>
                            Adams, Ansel. The Negative. Bulfinch, 1995. Part of Ansel Adam’s series, describes how
                            negatives are made and how they work.
                        </li>
                        <li>
                            Adams, Ansel. The Print. Morgan, 1968. Part of Ansel Adam’s series, describes how darkroom
                            printing works.
                        </li>
                        <li>
                            “Build a Cardboard Camera Obscura.” Build a Camera Obscura Out of Cardboard,
                            https://ataridogdaze.com/science/camera-obscura/. An instructional video on how to build a
                            camera obscura out of cardboard. I plan to recreate the camera built in this video in order
                            to get a grasp on how to build my own camera.
                        </li>
                        <li>
                            Jurgenson, Nathan. The Social Photo: on Photography and Social Media. Verso, 2020. Critique
                            on how photography has changed with social media.
                        </li>
                        <li>
                            Parker, Paul. “Convert Any Analog Camera to Digital with This DIY Hack.” Fstoppers, 13 Sept.
                            2022, https://fstoppers.com/diy/convert-any-analog-camera-digital-diy-hack-575091. An DIY
                            experiment with creating a digital adapter on film cameras using a Raspberry Pi.
                        </li>
                        <li>
                            Peddecord, K. Michael. “Behold the Future: Implications of Automated Image Analysis for the
                            Photographic Arts.” The International Journal of the Image, vol. 13, no. 1, 2022, pp.
                            47–62., https://doi.org/10.18848/2154-8560/cgp/v13i01/47-62. A paper about using artificial
                            intelligence in photography to determine “aesthetic”.
                        </li>
                        <li>
                            “Photoscopia.” Vickileonpublicart, https://www.vickileonartist.com/scottsdale-public-art. A
                            public art installation of a large scale kaleidoscope by Vicki Leon that prints photos
                            observed through the kaleidoscope.
                        </li>
                        <li>
                            Sontag, Susan. On Photography. Penguin, 2019. A collection of essays that gives a critical
                            historical overview of photography.
                        </li>
                        <li>“Wolfgang Tillmans: To Look without Fear: Moma.” The Museum of Modern Art,
                            https://www.moma.org/calendar/exhibitions/5440. An exhibit held at MoMA New York that uses a
                            unique design for showcasing photography.
                        </li>
                    </ul>
                </div>
            }
        ],
    },
    'ambient-watercolor': {
        name: 'Ambient Watercolor (2022)',
        imageUrl: 'ambient-watercolor-8.jpeg',
        summary: <p><i>Ambient Watercolor</i> is an experiment with ML5 and generative art. In a calm, tranquil
            environment, participants can create abstract watercolor paintings using their hands.</p>,
        link: <a target="_blank" href="https://ddo-nyu.github.io/watercolor/">Demo</a>,
        github: "",
        sections: [
            {
                title: 'Background',
                content: <div>
                    <p className="smaller-font">The journey to the creation of my final project of the Summer '22 term
                        began at the beginning of the
                        summer session. I already had previous coding experience, so my Creative Coding instructor,
                        Carrie, told
                        me to follow my own curriculum. She encouraged me to experiment with anything I have been
                        previously
                        curious about, so I told her I wanted to learn and experiment more with 3D web graphics
                        (Three.js) and
                        the idea of art installations. At the time, some ideas I had about my final project included
                        visualizing
                        music and placing in an art installation.</p>
                    <p className="smaller-font">During the first week of classes, I followed some ThreeJS tutorials
                        which taught
                        me the basics of creating objects, manipulating cameras, and shading. For the first creative
                        coding
                        assignment, “Opposites”, I created a 3D object with alternated turning into a sun or moon.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                        <img src="/assets/ambient_watercolor_1.png" alt="1" className="image"/>
                        <img src="/assets/ambient_watercolor_2.png" alt="2" className="image"/>
                    </div>
                    <p className="smaller-font">While I was experimenting with Three.js in Creative Coding, I was also
                        participating in group exercises in Interface Lab. For one of the exercises, we were tasked with
                        analyzing an existing technological interface. My group chose something simple–the mouse and
                        keyboard.
                        The mouse and keyboard has been so heavily integrating into our society that we have overlooked
                        all the
                        issues that come with it. Mainly, how it can cause pain for a lot of people after long term use.
                        This,
                        along with playing with the OrbitControls camera in Three.js, I began to toy with the idea of
                        being able
                        to manipulate objects on the screen with just your hand gestures.</p>
                    <p className="smaller-font">To do so, I knew that the webcam would be the easiest and most
                        assessable way to
                        recognize and track hand gestures. Carrie had suggested I looked into ML5, a machine learning
                        javascript
                        library, to recognize hand gestures through my webcam. I eventually went down a rabbit hole,
                        trying to
                        train my own model to recognize the specific gestures I wanted since prebuilt models, like
                        PoseNet, did
                        not do exactly what I wanted. In the interest of time, I abandoned my attempt to train my own
                        model and
                        instead modified the design of my intended user interaction to fit with PoseNet/HandPose.</p>
                    <p className="smaller-font">After being able to import the HandPose library, I modified my original
                        “Opposites” assignment to be a globe. The idea was to be able to rotate the globe horizontally
                        and
                        vertically by moving your hand to the right or left, and to control zoom with two hands (opened
                        to zoom
                        out, closed to zoom in).</p>
                    <img src="/assets/ambient-watercolor-3.gif" alt="3" className="image"/>
                    <p>
                        While the rotation effect was cool, the purpose of the project felt aimless, and I felt stumped
                        with what to do with it. Putting this idea on hold, I began researching about other topics that
                        I was interested in, which included generative art. I had seen a tutorial about simulating
                        watercolor digitally and using the concept of recursion to form the realistic randomness of
                        analog art. I prototyped the idea in P5 and began to think of ways of bringing the ideas from
                        the tutorial into animation. With animation, I thought of ways that would allow users to
                        interact with generative watercolor art.
                    </p>
                    <img src="/assets/ambient-watercolor-4.gif" alt="4" className="image"/>
                    <p>We began learning about serial input and output in Interface Lab, and I like the idea of having a
                        physical controller to interact with the watercolor sketch. The original idea for the
                        interaction was to use potentiometers to control the paintbrush. However, after feedback from
                        David, the use of potentiometers can be a cumbersome user experience, and I began to brainstorm
                        different way of interaction.
                    </p>
                    <p>
                        With my learnings from both ml5 and generative art, I ultimately decided to build my final
                        project as a combination of the two. The goal was to give users a calming and tranquil
                        experience playing with digital watercolor. I wanted to allow users to paint with the watercolor
                        brush using hand gestures, but be able to control the brush color with a physical control panel.
                        I wanted to have three potentiometers to represent the red, green, and blue values of the
                        brush’s color.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                        <img src="/assets/ambient-watercolor-5.jpeg" alt="5" className="image"/>
                        <img src="/assets/ambient-watercolor-6.jpeg" alt="6" className="image"/>
                    </div>
                    <p>I began building the control panel by laser cutting the design on cardboard. I wanted to see if
                        the board would stand up at an angle, so that the slanted surface will feel comfortable for the
                        user. After seeing how it would stand with cardboard, I cut a piece of acrylic, and began wiring
                        the breadboard to hook up the potentiometers. While I was adding the potentiometers, my
                        classmate, Ai, suggested that I added LEDs to bring more visuals to the panel. Excited about the
                        idea, I cut another piece of acrylic with holes for the LEDs.</p>
                    <img src="/assets/ambient-watercolor-7.jpeg" alt="7" className="image"/>
                    <p>This is the final result of the control panel (without the LEDs wired up). Ultimately I was
                        satisfied with the simple, color coordinated user interface. Wiring the LEDs was the tricky
                        part, because soldering wires to connect the LEDs that were superglued underneath the panel was
                        difficult.</p>
                    <img src="/assets/ambient-watercolor-8.jpeg" alt="8" className="image"/>
                    <p>As a final piece to this project, I added sound to put the user in the desired calm and tranquil
                        headspace. I recorded some ambient sound notes on Garageband and added the sound every time a
                        new brush stroke started on the screen. </p>
                    <p>Here are some examples of user testing the project:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                        <img src="/assets/ambient-watercolor-9.gif" alt="9" className="image"/>
                        <img src="/assets/ambient-watercolor-10.gif" alt="10" className="image"/>
                        <img src="/assets/ambient-watercolor-11.gif" alt="11" className="image"/>
                        <img src="/assets/ambient-watercolor-12.gif" alt="12" className="image"/>
                    </div>
                </div>,
            }
        ]
    },
    'golden-hour-clock': {
        name: 'Golden Hour Clock (2023)',
        imageUrl: '5W3A7311.jpg',
        summary: <p><i>Golden Hour Clock</i> is a physically computing project, displaying time using colors.</p>,
        sections: [
            {
                title: 'Background',
                content: <p>
                    The <i>Golden Hour Clock</i> began as a project to explore the concept of time. I was interested in
                    the idea of time being a human construct, and how we perceive time. I wanted to create a clock that
                    would display time in a way that was not numerical, but rather, in a way that was more natural and
                    intuitive. I was inspired by the idea of the golden hour, a period shortly after sunrise or before
                    sunset during which daylight is redder and softer than when the Sun is higher in the sky. I wanted
                    to create a clock that would display time using colors, and the colors would change depending on the
                    time of day. After the sun set, the clock would display partially in a dark blue color, depending on
                    the phase of the moon.
                </p>,
            },
            {
                title: 'Design',
                content: <div>
                    <p>I began ideating the clock through sketching. I wanted the clock to have a minimalist shape that
                        had LEDs behind it, bouncing the light against the wall it hung on. I wanted a soft, ambient
                        light that felt pleasing to look at.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                        <img src="/assets/IMG_0023.jpeg"/>
                        <img src="/assets/IMG_0024.jpeg"/>
                    </div>
                </div>
            },
            {
                title: 'Technical Details',
                content: <div>
                    <p>The clock face is made of acrylic, with a NeoPixel strip wrapped behind it. Controlling the
                        NeoPixels is an Arduino Nano IoT 33. Using the library, <a
                            href="https://www.arduino.cc/reference/en/libraries/wifinina/">WiFiNINA</a>, the Arduino
                        connects to the internet and gets the current time from the NTP server. Using the Arduino's
                        current location, the library, <a
                            href="https://www.arduino.cc/reference/en/libraries/sunset/">sunset</a>, to get the time of
                        sunrise and sunset, the Arduino then converts the time into a color value, and sends the color
                        value to the NeoPixels. The clock is powered by a 5V 2A power supply.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                        <img src="/assets/golden_hour.jpeg"/>
                        <img src="/assets/D96D26FF-0452-45F3-8EF2-8D0004525108.jpeg"/>
                    </div>
                </div>
            },
            {
                title: 'Final Result',
                content: <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                        <img src="/assets/5W3A7301.jpg"/>
                        <img src="/assets/5W3A7308.jpg"/>
                        <img src="/assets/5W3A7311.jpg"/>
                        <img src="/assets/5W3A7313.jpg"/>
                    </div>
                </div>
            }
        ]
    },
    '50-days-of-blender': {
        name: '50 Days of Blender (2023)',
        imageUrl: 'day36.png',
        link: <a target="_blank" href='https://www.instagram.com/3dncozy/'>Instagram</a>,
        summary: <p><i>50 Days of Blender (2023)</i> is a challenge to create a 3D render everyday for 50 days.</p>,
        sections: [
            {
                title: 'Background',
                content: <p>
                    <i>50 Days of Blender</i> was a 50 day challenge to learn the 3D software, Blender, and to practice
                    the art of creating everyday. Before starting this challenge, I had little to no experience with
                    Blender or any kind of 3D rendering. As an attempt to maintain consistency for this challenge, I
                    picked this isometric, polymer clay-like style for all 50 days. As the days progressed, I began to
                    realize how much joy each render brought me as I experimented with different techniques each day. I
                    also began to realize how much I enjoyed the process of creating, and how much I wanted to continue
                    to create everyday. Not only was I able to learn a new skill, I learned how consistency and practice
                    can lead to improvement and growth.
                </p>
            },
            {
                content: <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                    <img src="/assets/50days/day1.png" alt=""/>
                    <img src="/assets/50days/day2.png" alt=""/>
                    <img src="/assets/50days/day3.png" alt=""/>

                    <img src="/assets/50days/day4.png" alt=""/>
                    <img src="/assets/50days/day5_lamp.png" alt=""/>
                    <img src="/assets/50days/day10.png" alt=""/>

                    <img src="/assets/50days/day11.png" alt=""/>
                    <img src="/assets/50days/day13_lamp.png" alt=""/>
                    <img src="/assets/50days/day14_FRIDGE.png" alt=""/>

                    <img src="/assets/50days/day15_plant.png" alt=""/>
                    <img src="/assets/50days/day16_dishes.png" alt=""/>
                    <img src="/assets/50days/day16_plant_window.png" alt=""/>

                    <img src="/assets/50days/day17_tub.png" alt=""/>
                    <img src="/assets/50days/day18_chair_books.png" alt=""/>
                    <img src="/assets/50days/day19.png" alt=""/>

                    <img src="/assets/50days/day20_breakfast.png" alt=""/>
                    <img src="/assets/50days/day21_desk.png" alt=""/>
                    <img src="/assets/50days/day22_coffee.png" alt=""/>

                    <img src="/assets/50days/day23_bathroom.png" alt=""/>
                    <img src="/assets/50days/day24_ikea_livingroom.png" alt=""/>
                    <img src="/assets/50days/day25_flowerbed.png" alt=""/>

                    <img src="/assets/50days/day26_parsian_bfast.png" alt=""/>
                    <img src="/assets/50days/day27_balcony.png" alt=""/>
                    <img src="/assets/50days/day28_pond.png" alt=""/>

                    <img src="/assets/50days/day29_snow.png" alt=""/>
                    <img src="/assets/50days/day30_washingmachine.png" alt=""/>
                    <img src="/assets/50days/day31_pies.png" alt=""/>

                    <img src="/assets/50days/day32.png" alt=""/>
                    <img src="/assets/50days/day33.png" alt=""/>
                    <img src="/assets/50days/day34.png" alt=""/>

                    <img src="/assets/50days/day35.png" alt=""/>
                    <img src="/assets/50days/day36.png" alt=""/>
                    <img src="/assets/50days/day38.png" alt=""/>

                    <img src="/assets/50days/day39.png" alt=""/>
                    <img src="/assets/50days/day40.png" alt=""/>
                    <img src="/assets/50days/day41.png" alt=""/>

                    <img src="/assets/50days/day41_logo.png" alt=""/>
                    <img src="/assets/50days/day43.png" alt=""/>
                    <img src="/assets/50days/day43_1.png" alt=""/>

                    <img src="/assets/50days/day44.png" alt=""/>
                    <img src="/assets/50days/day45.png" alt=""/>
                    <img src="/assets/50days/day46.png" alt=""/>

                    <img src="/assets/50days/day47.png" alt=""/>
                    <img src="/assets/50days/day50.png" alt=""/>
                </div>
            }
        ]
    },
    'digital-yearbook': {
        name: 'Digital Yearbook (2022)',
        imageUrl: 'digital_yearbook.png',
        link: <a target="_blank" href="https://dot-mellow-mandevilla.glitch.me/">Demo</a>,
        github: 'https://github.com/ddo-nyu/digital-yearbook',
        summary: <p><i>Digital Yearbook</i> is an attempt to bring a cherished physical object to the digital space,
            allowing for modern features to track our memories.</p>,
        sections: [{
            title: 'Background',
            content: <p>
                This project began as a collaboration with Elizabeth Engelman. We had previously spoken about creating
                an online yearbook as a place to share our class memories. There were so many pictures and videos over
                our exciting summer term that we felt it would be great to have them in one place. We saw how
                collaborative apps like Figma and Miro were key to collaboration, especially in a time of remote work,
                and we wanted to create a similar experience for our yearbook. We wanted to create a space where we
                could all share our memories and see each other's contributions.
            </p>,
        }, {
            title: 'Design',
            content: <div>
                <p>
                    We wanted the yearbook to look and feel like a book, but wanted to take advantage of the digital
                    medium by incorporating moving elements, like videos and gifs. We thought about how other platforms,
                    like Miro and Figma, used sockets to allow realtime collaboration and we wanted to use the same
                    method. However, we didn’t want it to feel like a design tool, so we contained the collaboration to
                    the pages of the book. We wanted to add features that allowed users to add text and stickers to the
                    pages, but kept the author of those elements anonymous to replicate how a physical yearbook would be
                    signed.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                    <img src="/assets/yearbook_sketch1.png" alt="yearbook sketch"/>
                    <img src="/assets/yearbook_sketch2.png" alt="yearbook sketch"/>
                    <img src="/assets/yearbook_sketch3.png" alt="yearbook sketch"/>
                    <img src="/assets/yearbook_sketch4.png" alt="yearbook sketch"/>
                </div>
            </div>
        }, {
            title: 'Technical Details',
            content: <p>
                We used <a target="_blank" href="http://socket.io/">Socket.io</a> to integrate the realtime
                collaboration. For the class
                photo gifs, Liz found the <a target="_blank"
                                             href="https://yahoo.github.io/gifshot/">Gifshot</a> library, which is an
                open-source library that uses your webcam to create gifs. For the book view, we used a library called <a
                href="http://www.turnjs.com/">TurnJs</a>, another open-source library, which turns a block of html and
                automatically puts it in a flippable book view. I imported jQuery to be able to use TurnJs, so Liz and I
                took advantage of it and used the library for all of our click events.
            </p>
        },
            {
                content: <video src="/assets/yearbook_demo.mov" controls/>
            }
        ]
    },
    'verdant': {
        name: 'Verdant (2023)',
        imageUrl: 'verdant_cover.png',
        link: <a target="_blank" href="https://ddonyu.itch.io/verdant">Demo</a>,
        sections: []
    }
};

export const professionalProjects = {
    'processing-collaborative-editor': {
        name: 'Processing Collaborative Editor',
        imageUrl: 'processing-collab-editor.png',
        link: <a target="_blank" href="https://doradocodes.github.io/processing-collab-editor/">Download the app</a>,
        github: "https://github.com/doradocodes/processing-collab-editor",
        summary: <p>
            As part of the pr05 Grant with the Processing Foundation, this project is a prototype for a new
            collaborative code editor designed for the Processing Foundation (pr05 2024). It aims to enhance the coding
            experience for Processing users by providing a platform for real-time collaboration.
        </p>,
        sections: [{
            title: 'Overview',
            content: <div><p>
                The Processing Collaborative Editor is a desktop application designed to make collaborative coding with
                Processing accessible and engaging for students, educators, and beginners in creative coding. This
                project emerged from the goal of bridging creative practice with technical education, allowing users to
                create and experiment with code in real time. Processing, known for its versatility in visual arts and
                coding education, provided the perfect foundation for this tool.</p>

                <iframe
                    style={{
                        width: '100%',
                        height: '500px',
                        maxWidth: '800px',
                        margin: '2em auto',
                        display: 'block',
                    }}
                    src="https://www.youtube.com/embed/AxV3lhJCh2k?si=6zql8Xr9WW6yBFf3&amp;start=5602"
                    title="YouTube video player" frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            </div>
        },
            {
                title: 'Project Goals',
                content: <div>
                    <p>The Processing Collaborative Editor was born out of a vision to create an accessible,
                        community-driven tool for learning and creating with Processing. This project aimed to:</p>
                    <ul>
                        <li>
                            Make Code Editor Development Accessible: By using modern web technologies, we wanted
                            developers to easily contribute and expand the editor's features, similar to how VSCode
                            supports extension development.
                        </li>
                        <li>
                            Simplify the Interface for Beginners: We designed the editor specifically for students and
                            beginners, with a streamlined user interface that removes complexities like filesystem
                            management, allowing students to jump straight into coding.
                        </li>
                        <li>
                            Enable Real-time Collaboration: In a world where virtual collaboration is key, we sought to
                            enable users to co-create sketches in real time, similar to tools like Google Docs or Figma.
                        </li>
                    </ul>
                </div>
            },
            {
                title: 'The Processing Collaborative Editor (PCE)',
                content: <div>
                    <p>The end result was the Processing Collaborative Editor—a desktop app for Mac and Windows that
                        enables real-time, collaborative coding with Processing. After installation, users can jump into
                        sketch creation immediately. Here’s a quick demo of how it works:</p>
                    <video src="/assets/demo.mov" controls/>
                    <b>Highlights</b>
                    <ul>
                        <li>
                            Launching a Sketch: Open the app, click “play,” and start coding. As an example, let’s
                            create a sketch that draws a circle at the mouse’s location.
                        </li>
                        <li>
                            Testing and Iterating: Test the sketch by pressing the play button or using the shortcut
                            (CMD-R on Mac).
                        </li>
                        <li>
                            Collaborative Editing: When it’s time to collaborate, click “Collaborate” next to the
                            sketch’s name. Share the Room ID with collaborators, and they can join by entering their
                            name and ID. You’ll then see their cursors in the editor as you work together.
                        </li>
                        <li>
                            Real-time Experimentation: Each collaborator can run or save the sketch independently,
                            allowing real-time experimentation without interfering with others.
                        </li>
                    </ul>
                </div>
            },
            // {
            //     title: 'Development Timeline',
            //     content: <div>
            //
            //     </div>
            // },
            {
                title: 'Key Technologies',
                content: <div>
                    <p>
                        Building the Processing Collaborative Editor relied on several technologies that made development fast, modular, and collaborative:
                        <ul>
                            <li>
                                Electron: Using web technologies (HTML, CSS, JavaScript) to build a desktop app enabled us to reach a broad community of developers, inviting contributions to improve and expand the editor.
                            </li>
                            <li>
                                React: Inside Electron, I built the UI as a React app for modularity and easy future customization.
                            </li>
                            <li>
                                CodeMirror: For the code editor component, we used CodeMirror 6, which offers a rich, adaptable editing experience.
                            </li>
                            <li>
                                Y.js: The backbone of our real-time collaboration, Y.js enabled seamless multi-user editing by handling complex merge logic, with connections managed by a WebSocket server on Render.
                            </li>
                        </ul>
                    </p>
                </div>
            },
            {
                title: 'Future Vision & Impact',
                content: <div>
                    <p>Looking ahead, the Processing Collaborative Editor has endless potential. Some features I’d love to add include:</p>
                    <ul>
                        <li>
                            Library Imports: An easy way to import the wealth of existing Processing libraries.
                        </li>
                        <li>
                            Peer-to-peer Collaboration with WebRTC: Reduced latency and enhanced data privacy for a more connected experience.
                        </li>
                        <li>
                            Classroom Integration: Bringing the editor into classrooms to gather feedback from students and educators.
                        </li>
                    </ul>
                    <p>I’m excited to see where this tool could go and hope others will contribute their ideas—please feel free to submit feature requests on GitHub!</p>
                </div>
            },
            // {
            //     title: 'Learnings',
            //     content: <div>
            //
            //     </div>
            // },
            // {
            //     title: 'Acknowledgements',
            //     content: <div>
            //     </div>
            // }
        ]
    },
    'square-marketing': {
        name: 'Square Marketing',
        imageUrl: 'square_1.png',
        summary: <p>
            At Square, I worked closely with the Marketing Creative team to implement new features and pages for the
            squareup.com website. Below are some of the pages I worked on.
        </p>,
        sections: [{
            title: 'Campaigns',
            content: <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                <div>
                    <img src="/assets/square_1.png" alt="Squareup.com"/>
                    <a target="_blank" href="https://squareup.com/ie/en/campaign/everything-almost">View</a>
                </div>
                <div>
                    <img src="/assets/square-2.png" alt="Squareup.com"/>
                    <a target="_blank" href="https://squareup.com/us/en/solutions/business-needs">View</a>
                </div>
                <div>
                    <img src="/assets/square-3.png" alt="Squareup.com"/>
                    <a target="_blank" href="https://squareup.com/jp/ja/campaign/10-anniversary">View</a>
                </div>
                <div>
                    <img src="/assets/square-4.png" alt="Squareup.com"/>
                    <a target="_blank" href="https://squareup.com/us/en/events/future-of-commerce">View</a>
                </div>
                <div>
                    <img src="/assets/square-5.png" alt="Squareup.com"/>
                    <a target="_blank" href="https://squareup.com/fr/fr/campaign/gerer-son-entreprise">View</a>
                </div>
                <div>
                    <img src="/assets/square-6.png" alt="Squareup.com"/>
                    <a target="_blank" href="https://squareup.com/us/en/compare">View</a>
                </div>
            </div>
        }],
    },
    'square-web-payments': {
        name: 'Square Web Payments SDK',
        imageUrl: 'card-payment-method-web-page.webp',
        summary: <p>
            At Square, I worked on the Web Payments team, where we developed and maintained the Square Web Payments SDK, a JavaScript library that allows developers to integrate Square payments into their websites. I was responsible for implementing new features, fixing bugs, and writing documentation for the SDK.
        </p>,
        sections: [
            // {
            //     title: 'Web Payments SDK',
            //     content: <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]"></div>
            // }
        ],
    },
    'kodak-moments': {
        name: 'Kodak Moments',
        link: <a target="_blank" href="https://www.kodakmoments.com/">Visit</a>,
        imageUrl: 'kodak_moments_1.png',
        summary: <p>
            KodakMoments.com is a website where customers can create unique, personalized photo gifts for their loved
            ones. As the lead Front-end engineer, I was responsible for developing and maintaining all aspects of the
            website, including page layouts, product creation tools, and shopping carts. Displayed below is the flow to
            create a canvas print. The user uploads a photo and is taken to screen where the photo can be edited and
            previewed on the product. Visit this website at <a target="_blank"
                                                               href="https://www.kodakmoments.com/"><b>kodakmoments.com</b></a>.
        </p>,
        sections: [{
            title: 'Sample Screens',
            content: <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
                <div>
                    <img src="/assets/kodak_moments_1.png" alt="KodakMoments.com"/>
                    <p>The Home Page of the Kodak Moments. The user first enters the website here and is show the latest
                        discounts and featured products.</p>
                </div>
                <div>
                    <img src="/assets/kodak_moments_2.png" alt="KodakMoments.com"/>
                    <p>The Product Description Page of customized Canvas Prints. Users can see a sample of the quality
                        of the products and can choose a size to create a print with.</p>
                </div>
                <div>
                    <img src="/assets/kodak_moments_3.png" alt="KodakMoments.com"/>
                    <p>The Upload page allows users to upload their desired images to the placed on the product. Users
                        can upload as many photos as they want, and all uploaded images be saved for use on other
                        products.</p>
                </div>
                <div>
                    <img src="/assets/kodak_moments_4.png" alt="KodakMoments.com"/>
                    <p>The Editing page is where users can crop, rotate, or apply filters to their photos.</p>
                </div>
                <div>
                    <img src="/assets/kodak_moments_5.png" alt="KodakMoments.com"/>
                    <p>The Preview page is where users can view a 3D preview of their product and confirm their changes
                        before adding it to their cart.</p>
                </div>
                <div>
                    <img src="/assets/kodak_moments_6.png" alt="KodakMoments.com"/>
                    <p>Once the user adds their product to their cart, they are redirected to the Cart page. They can
                        continue to create more products and add it to their Cart. When they are ready to purchase, they
                        can return to this page by clicking the Card icon in the top right of the page, and continue to
                        checkout.</p>
                </div>

            </div>
        }],
    },
    // 'grappling-inhouse': {
    //     name: 'Grappling Inhouse',
    //     imageUrl: 'gih-1.png',
    //     summary: <p>
    //         Grappling-InHouse.com is a social media website that lets recreational Grappling gyms create leagues, teams,
    //         and tournaments. It is a online community that brings together casual fighters who enjoy participating in
    //         competitive atmosphere. Since the intended users were had various backgrounds, I wanted to ensure there was
    //         simple and easy navigation. I wanted the design to look clean and simple to be unintimidating to users who
    //         were used to analog organization of these leagues. Visit this website at grappling-inhouse.com.
    //     </p>,
    //     sections: [{
    //         title: 'Sample Screens',
    //         content: <div className="grid grid-cols-1 md:grid-cols-2 gap-[1em]">
    //             <div>
    //                 <img src="/assets/kodak_moments_1.png" alt="KodakMoments.com"/>
    //                 <p>The Home Page of the Kodak Moments. The user first enters the website here and is show the latest
    //                     discounts and featured products.</p>
    //             </div>
    //             <div>
    //                 <img src="/assets/kodak_moments_2.png" alt="KodakMoments.com"/>
    //                 <p>The Product Description Page of customized Canvas Prints. Users can see a sample of the quality
    //                     of the products and can choose a size to create a print with.</p>
    //             </div>
    //             <div>
    //                 <img src="/assets/kodak_moments_3.png" alt="KodakMoments.com"/>
    //                 <p>The Upload page allows users to upload their desired images to the placed on the product. Users
    //                     can upload as many photos as they want, and all uploaded images be saved for use on other
    //                     products.</p>
    //             </div>
    //             <div>
    //                 <img src="/assets/kodak_moments_4.png" alt="KodakMoments.com"/>
    //                 <p>The Editing page is where users can crop, rotate, or apply filters to their photos.</p>
    //             </div>
    //             <div>
    //                 <img src="/assets/kodak_moments_5.png" alt="KodakMoments.com"/>
    //                 <p>The Preview page is where users can view a 3D preview of their product and confirm their changes
    //                     before adding it to their cart.</p>
    //             </div>
    //             <div>
    //                 <img src="/assets/kodak_moments_6.png" alt="KodakMoments.com"/>
    //                 <p>Once the user adds their product to their cart, they are redirected to the Cart page. They can
    //                     continue to create more products and add it to their Cart. When they are ready to purchase, they
    //                     can return to this page by clicking the Card icon in the top right of the page, and continue to
    //                     checkout.</p>
    //             </div>
    //
    //         </div>
    //     }],
    // },
}

import React, { useEffect } from "react";
import style from "../module/lendingpage.module.css";
import images from "../assets/images";
import Button from "./Button";
import { Helmet } from 'react-helmet-async';


const LendingPage = ({setIsVisible}) => {


  useEffect(() => {
    if (true) {
      var settings = {
        pointDensity: 9,
        connections: 2,
        sizeVariation: 0.2,
        velocity: 0.0003,
        maxMovement: 50,
        attractionRange: 300,
        attractionFactor: 0.08,
        imgWidth: 14,
        imgHeight: 12,
        lineColor: "#006494",
        particleDensity: 0.2,
        particleChance: 0.2,
        particleVelocity: 40,
        particleColor: "#0077B6",
        ballcolor: "#0077B6",
        particleLength: 50,
        flashRadius: 20,
        flashOpacity: 0.8,
        flashDecay: 0.8,
      };

      var start = null,
        lasttimestamp = null;

      var points = [],
        particles = [];

      var mousePoint = { x: 0, y: 0 };

      var canvas = document.getElementById("canvas"),
        ctx = canvas.getContext("2d");

      // Resize the canvas to fill browser window dynamically
      var resizeTimer;
      window.addEventListener("resize", resizeCanvas, false);
      function resizeCanvas() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
          createPoints();
          drawFrame();
        }, 250);
      }
      resizeCanvas();

      createPoints();

      document.onmousemove = handleMouseMove;

      window.requestAnimationFrame(animate);

      function createPoints() {
        points = [];
        particles = [];
        for (
          var x = 0 - 100;
          x < canvas.width + 100;
          x = x + 1000 / settings.pointDensity
        ) {
          for (
            var y = 0 - 100;
            y < canvas.height + 100;
            y = y + 1000 / settings.pointDensity
          ) {
            var px = Math.floor(
              x + (Math.random() * 1000) / settings.pointDensity
            );
            var py = Math.floor(
              y + (Math.random() * 1000) / settings.pointDensity
            );
            var pSizeMod = Math.random() * settings.sizeVariation + 1;
            var pw = settings.imgWidth * pSizeMod;
            var ph = settings.imgHeight * pSizeMod;
            var pAnimOffset = Math.random() * 2 * Math.PI;
            var p = {
              x: px,
              originX: px,
              y: py,
              originY: py,
              w: pw,
              h: ph,
              sizeMod: pSizeMod,
              animOffset: pAnimOffset,
              attraction: 0,
              flashOpacity: 0,
            };
            points.push(p);
          }
        }

        // For each point, find the closest points
        for (var i = 0; i < points.length; i++) {
          var closest = [];
          var p1 = points[i];
          for (var j = 0; j < points.length; j++) {
            var p2 = points[j];
            if (!contains(p2.closest, p1) && p1 !== p2) {
              var placed = false;
              for (var k = 0; k < settings.connections; k++) {
                if (!placed && closest[k] === undefined) {
                  closest[k] = p2;
                  placed = true;
                }
              }

              for (var k1 = 0; k1 < settings.connections; k1++) {
                if (
                  !placed &&
                  getDistance(p1, p2) < getDistance(p1, closest[k1])
                ) {
                  closest[k1] = p2;
                  placed = true;
                }
              }
            }
          }
          p1.closest = closest;
        }
      }

      function animate(timestamp) {
        // Calculate frametime
        if (!start) {
          start = timestamp;
          lasttimestamp = timestamp;
        }
        var elapsed = timestamp - start,
          delta = (timestamp - lasttimestamp) / 100;
        lasttimestamp = timestamp;

        // Move points around
        for (var i = 0; i < points.length; i++) {
          var point = points[i];

          var attractionOffset = { x: 0, y: 0 };
          var distanceToMouse = getDistance(
            { x: point.originX, y: point.originY },
            mousePoint
          );
          if (distanceToMouse <= settings.attractionRange) {
            var displacementFactor =
              ((Math.cos(
                (distanceToMouse / settings.attractionRange) * Math.PI
              ) +
                1) /
                2) *
              settings.attractionFactor;
            attractionOffset.x = displacementFactor * (mousePoint.x - point.x);
            attractionOffset.y = displacementFactor * (mousePoint.y - point.y);
          }

          point.x =
            point.originX +
            Math.sin(elapsed * settings.velocity + point.animOffset) *
              settings.maxMovement *
              point.sizeMod +
            attractionOffset.x;
          point.y =
            point.originY -
            Math.cos(elapsed * settings.velocity + point.animOffset) *
              settings.maxMovement *
              point.sizeMod +
            attractionOffset.y;

          point.flashOpacity = Math.max(
            0,
            point.flashOpacity - settings.flashDecay * delta
          );
        }

        // Move particles
        for (var i1 = 0; i1 < particles.length; i1++) {
          var particle = particles[i1];

          var origin = points[particle.origin];
          var target = origin.closest[particle.target];

          var distance = getDistance(
            { x: origin.x, y: origin.y },
            { x: target.x, y: target.y }
          );
          var direction = {
            x: (target.x - origin.x) / distance,
            y: (target.y - origin.y) / distance,
          };

          particle.traveled += settings.particleVelocity * delta;
          particle.direction = direction;

          particle.x = origin.x + direction.x * particle.traveled;
          particle.y = origin.y + direction.y * particle.traveled;

          if (!between(origin, { x: particle.x }, target)) {
            particles.splice(i1, 1);
            i1--;
          }
        }

        // Spawn new particles
        for (var i2 = 0; i2 < settings.particleDensity * points.length; i2++) {
          if (Math.random() < settings.particleChance * delta) {
            var pOriginNum = Math.floor(Math.random() * points.length);
            var pOrigin = points[pOriginNum];
            var pTargetNum = Math.floor(Math.random() * pOrigin.closest.length);
            var px = pOrigin.x;
            var py = pOrigin.y;
            var p = {
              origin: pOriginNum,
              target: pTargetNum,
              x: px,
              y: py,
              traveled: 0,
              direction: { x: 0, y: 0 },
            };
            particles.push(p);
            pOrigin.flashOpacity = settings.flashOpacity;
          }
        }

        drawFrame();

        window.requestAnimationFrame(animate);
      }

      function handleMouseMove(event) {
        mousePoint.x = event.pageX;
        mousePoint.y = event.pageY;
      }

      function drawFrame() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (var i = 0; i < points.length; i++) {
          drawLines(points[i]);
        }

        for (var i3 = 0; i3 < particles.length; i3++) {
          var particle = particles[i3];
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(
            particle.x - particle.direction.x * settings.particleLength,
            particle.y - particle.direction.y * settings.particleLength
          );
          ctx.strokeStyle = settings.particleColor;
          ctx.stroke();
        }

        for (var i4 = 0; i4 < points.length; i4++) {
          var point = points[i4];
          if (point.flashOpacity > 0) {
            ctx.beginPath();
            ctx.rect(
              point.x - settings.flashRadius,
              point.y - settings.flashRadius,
              settings.flashRadius * 2,
              settings.flashRadius * 2
            );
            var gradient = ctx.createRadialGradient(
              point.x,
              point.y,
              settings.flashRadius,
              point.x,
              point.y,
              1
            );
            gradient.addColorStop(0, "rgba(255, 255, 255, 0)");
            gradient.addColorStop(
              1,
              "rgba(255, 255, 255, " + point.flashOpacity + ")"
            );
            ctx.fillStyle = gradient;
            ctx.fill();
          }

          // Draw a circle instead of the image
          ctx.beginPath();
          ctx.arc(point.x, point.y, point.w / 2, 0, Math.PI * 2, false);
          ctx.fillStyle = `${settings.ballcolor}`;
          ctx.fill();
        }
      }

      function drawLines(p) {
        for (var i in p.closest) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.closest[i].x, p.closest[i].y);
          ctx.strokeStyle = settings.lineColor;
          ctx.stroke();
        }
      }

      // Util functions
      function getDistance(p1, p2) {
        return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
      }

      function contains(a, obj) {
        if (a !== undefined) {
          for (var i = 0; i < a.length; i++) {
            if (a[i] === obj) {
              return true;
            }
          }
        }
        return false;
      }

      function between(p1, p2, t) {
        return (p1.x - p2.x) * (p2.x - t.x) > 0;
      }
    }
  }, []);

  return (
    <div className={style.homeCon}>
       <Helmet>
        <title>Neuralize Club</title>
        <meta name="description" content="Neuralize Club is a university club focused on empowering students with Python and AI/ML skills through seminars, tools, resources, and expert insights."></meta>
        <meta name="keywords" content="Neuralize Club,neuralize, neuralize club, Neuralize,  neuralize msu, neuralize club msu, msu ai club, neuralize, Neural Networks, Machine Learning, AI Tools, Deep Learning, Artificial Intelligence, AI Technology"></meta>
        <meta property="og:title" content="Neuralize Club"></meta>
        <meta property="og:description" content="Neuralize Club is a university club dedicated to empowering students with Python and AI/ML skills through seminars, tools, resources, and expert insights."></meta>
        <meta property="og:type" content="website"></meta>
        <meta property="og:url" content="https://neuralize.in/"></meta>
        <meta name="twitter:title" content="Neuralize"/>
        <meta name="twitter:description" content="Neuralize Club is a university club dedicated to empowering students with Python and AI/ML skills through seminars, tools, resources, and expert insights." />
        <link rel="canonical" href="https://neuralize.in/"></link>
         <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Neuralize Club",
              "item": "https://neuralize.in/"
            }
          ],
          "potentialAction": [
            {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://neuralize.in/search?q={search_term_string}"
              },
              "query-input": "required name=search_term_string"
            }
          ]
        }
        `}
        </script>
        <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Neuralize Club",
          "url": "https://neuralize.in",
          "logo": "/neuralize.png",
          "sameAs": [
            "https://www.linkedin.com/company/neuralizeclub",
            "https://www.instagram.com/neuralizeclub",
            "https://github.com/neuralize-club",
            "https://discord.gg/zCTz98Fz",
            "https://x.com/neuralizeclub"
          ]
        }
        `}
        </script>
        <script type="application/ld+json">
        {`
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [{
              "@type": "Question",
              "name": "What is Neuralize Club?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Neuralize Club is a community based at Maharaja Sayajirao University that focuses on the intersection of technology, innovation, and creativity. The club provides resources, discussions, and events centered around topics like artificial intelligence, machine learning, and other emerging technologies. It aims to bring together like-minded individuals who are passionate about exploring and advancing in the tech world, fostering collaboration, learning, and networking opportunities among its members"
              }
            },{
              "@type": "Question",
              "name": "How to Join Neuralize Club?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Go to the official Neuralize Club website (Neuralize.in) to find more information about Club and upcoming Events."
              }
            },{
              "@type": "Question",
              "name": "What are the benefits of joining Neuralize Club?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Joining Neuralize Club offers numerous benefits including access to exclusive workshops, networking opportunities with industry professionals, hands-on projects, and a platform to collaborate with peers who share similar interests in technology and innovation."
              }
            },{
              "@type": "Question",
              "name": "Who can join Neuralize Club?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Neuralize Club is open to all students of Maharaja Sayajirao University who have an interest in technology, artificial intelligence, and related fields. We welcome members from all academic backgrounds."
              }
            },{
              "@type": "Question",
              "name": "What kind of activities does Neuralize Club organize?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The club organizes a variety of activities including guest lectures, hackathons, coding workshops, AI and machine learning projects, and social events to foster community among members"
              }
            }]
          }
      `}
        </script>
      
      </Helmet>
      <canvas id="canvas" />
      <div className={style.containerHome}>
        <div className={style.title1} id="title1">
          <span>Welcome to</span> <br />
          <b className={style.title2}>Neuralize</b>
        </div>
        <div className={style.explore} onClick={() => setIsVisible(false)}>
          <Button>Explore</Button>
        </div>
        <div className={style.boy} id="boy">
          <img
            src={images.robot}
            alt="Neuralize"
            loading="lazy"
            className={style.image}
            id="boy-image"
            title="Neuralize"
          />
        </div>
      </div>
    </div>
  );
};

export default LendingPage;

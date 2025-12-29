import express from "express";
import cors from "cors";

const app = express();

const corsOptions = {
    origin:["http://localhost:5173"]
}
app.use(cors(corsOptions))

app.get("/", (req, res) => {
    res.json({
       blogPost:[
  {
    "title": "The Future of AI in Healthcare",
    "author": "Dr. Anya Sharma",
    "content": "A look into how artificial intelligence is revolutionizing patient care and medical research, from diagnostics to personalized treatments."
  },
  {
    "title": "Mastering the Art of Sourdough",
    "author": "Chef Leo Chen",
    "content": "A beginner's guide to baking the perfect sourdough loaf at home, covering starter care, hydration, and the final bake."
  },
  {
    "title": "Sustainable Living: Tips for a Greener Home",
    "author": "Environmentalist Chloe Davis",
    "content": "Practical and easy-to-implement tips for reducing your environmental impact at home, including energy saving, waste reduction, and water conservation."
  },
  {
    "title": "A Journey Through the Scottish Highlands",
    "author": "Travel Writer Ben Carter",
    "content": "Exploring the breathtaking landscapes and rich history of the Scottish Highlands, from majestic mountains to ancient castles."
  },
  {
    "title": "The Psychology of Productivity",
    "author": "Psychologist Dr. Evelyn Reed",
    "content": "Understanding the mental processes behind productivity and how to overcome common roadblocks to achieve your goals."
  },
  {
    "title": "Introduction to Web Development in 2025",
    "author": "Developer Sam Rivera",
    "content": "An overview of the current landscape of web development, including popular frameworks, languages, and best practices for new developers."
  },
  {
    "title": "Exploring the Depths: The Science of Oceanography",
    "author": "Marine Biologist Dr. Kenji Tanaka",
    "content": "A fascinating look at the scientific study of the world's oceans, covering everything from currents and marine life to the impact of climate change."
  }
]
         
       
    })
})


app.listen(8080, () => {
    console.log("Server started on port 8080")
})
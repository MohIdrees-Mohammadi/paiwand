import HeroBanner from "@/components/HeroBanner";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const posts = [
    {
      id: 1,
      title: "What is it Like in a Bridging Hotel?",
      excerpt:
        "For many refugees, fleeing their homelands is merely the first hurdle they have to overcome...",
      date: "03/03/2023",
      author: "Clarisas Ki",
      image: "/hejab girl.jpg",
      link: "/posts/bridging-hotel",
    },
    {
      id: 2,
      title: "News Summary - August (part 2)",
      excerpt:
        "Refugee Council calls on the government to let Afghans rejoin family in the UK...",
      date: "31/08/2022",
      author: "Asaad Jamil",
      image: "/hejab girl.jpg",
      link: "/posts/august-2",
    },
    {
      id: 3,
      title: "News Summary - August (part 1)",
      excerpt:
        "One year since the Taliban took over, Afghanistan has become the world’s worst humanitarian crisis...",
      date: "16/08/2022",
      author: "Asaad Jamil",
      image: "/hejab girl.jpg",
      link: "/posts/august-1",
    },
    {
      id: 30,
      title: "News Summary - August (part 1)",
      excerpt:
        "One year since the Taliban took over, Afghanistan has become the world’s worst humanitarian crisis...",
      date: "16/08/2022",
      author: "Asaad Jamil",
      image: "/hejab girl.jpg",
      link: "/posts/august-1",
    },
    {
      id: 4,
      title: "News Summary - August (part 1)",
      excerpt:
        "One year since the Taliban took over, Afghanistan has become the world’s worst humanitarian crisis...",
      date: "16/08/2022",
      author: "Asaad Jamil",
      image: "/hejab girl.jpg",
      link: "/posts/august-1",
    },
    {
      id: 5,
      title: "News Summary - August (part 1)",
      excerpt:
        "One year since the Taliban took over, Afghanistan has become the world’s worst humanitarian crisis...",
      date: "16/08/2022",
      author: "Asaad Jamil",
      image: "/hejab girl.jpg",
      link: "/posts/august-1",
    },
    {
      id: 6,
      title: "News Summary - August (part 1)",
      excerpt:
        "One year since the Taliban took over, Afghanistan has become the world’s worst humanitarian crisis...",
      date: "16/08/2022",
      author: "Asaad Jamil",
      image: "/hejab girl.jpg",
      link: "/posts/august-1",
    },
    {
      id: 7,
      title: "News Summary - August (part 1)",
      excerpt:
        "One year since the Taliban took over, Afghanistan has become the world’s worst humanitarian crisis...",
      date: "16/08/2022",
      author: "Asaad Jamil",
      image: "/hejab girl.jpg",
      link: "/posts/august-1",
    },
    {
      id: 8,
      title: "News Summary - August (part 1)",
      excerpt:
        "One year since the Taliban took over, Afghanistan has become the world’s worst humanitarian crisis...",
      date: "16/08/2022",
      author: "Asaad Jamil",
      image: "/hejab girl.jpg",
      link: "/posts/august-1",
    },
    // Add more posts here...
  ];

  const BlogCard = ({ post }) => (
    <>


      <div  className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col">
        {/* Thumbnail */}
        <div className="relative h-48 w-full">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          <p className="text-xs text-gray-500 mb-2">
            {post.date} • {post.author}
          </p>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {post.title}
          </h3>
          <p className="text-sm text-gray-600 flex-grow line-clamp-3">
            {post.excerpt}
          </p>
          <Link
            href={post.link}
            className="text-blue-600 font-medium mt-4 hover:underline"
          >
            Read More →
          </Link>
        </div>
      </div>
    </>
  );

  return (
    <>
      <HeroBanner
        heading="Supporting Refugees"
        paragraph="We are committed to providing young refugees with safe accommodation, education, and opportunities to thrive. Together, we can help them rebuild their lives and create brighter futures."
        button="Learn More"
        link="#articles"
      />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Latest Articles</h1>

        <div id="articles" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </main>
    </>
  );
}

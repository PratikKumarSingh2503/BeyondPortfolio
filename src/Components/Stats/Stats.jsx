import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGithub, FaStar, FaCodeBranch, FaUsers, FaDownload, FaBook } from 'react-icons/fa';

const GITHUB_USERNAME = 'PratikKumarSingh2503';

const Stats = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [stats, setStats] = useState({
    repositories: 0,
    stars: 0,
    forks: 0,
    followers: 0,
    contributions: 0,
    languages: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch user info
        const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
        const userData = await userRes.json();
        // Fetch repos
        let repos = [];
        let page = 1;
        let hasMore = true;
        while (hasMore) {
          const repoRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&page=${page}`);
          const repoData = await repoRes.json();
          if (repoData.length > 0) {
            repos = repos.concat(repoData);
            page++;
          } else {
            hasMore = false;
          }
        }
        // Calculate stats
        const stars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0);
        const forks = repos.reduce((acc, repo) => acc + repo.forks_count, 0);
        const languagesSet = new Set();
        repos.forEach(repo => {
          if (repo.language) languagesSet.add(repo.language);
        });
        setStats({
          repositories: repos.length,
          stars,
          forks,
          followers: userData.followers,
          contributions: 0, // Optionally fetch from GitHub GraphQL API for real contributions
          languages: languagesSet.size
        });
      } catch (err) {
        setError('Failed to fetch GitHub stats.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statItems = [
    {
      icon: <FaGithub />,
      label: "Repositories",
      value: stats.repositories,
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <FaStar />,
      label: "Stars Earned",
      value: stats.stars,
      color: "from-yellow-500 to-yellow-600"
    },
    {
      icon: <FaCodeBranch />,
      label: "Forks",
      value: stats.forks,
      color: "from-green-500 to-green-600"
    },
    {
      icon: <FaUsers />,
      label: "Followers",
      value: stats.followers,
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: <FaBook />,
      label: "Languages",
      value: stats.languages,
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">
            GitHub Statistics
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            My contributions to the open-source community and coding journey
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <span className="text-gray-500 dark:text-gray-400 text-lg animate-pulse">Loading GitHub stats...</span>
          </div>
        ) : error ? (
          <div className="flex justify-center items-center py-12">
            <span className="text-red-500 text-lg">{error}</span>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {statItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                <div className={`w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-r ${item.color} flex items-center justify-center text-white text-xl`}>
                  {item.icon}
                </div>
                <motion.div
                  className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2"
                  key={item.value}
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.3 }}
                >
                  {item.value.toLocaleString()}+
                </motion.div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        {/* GitHub Profile Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-300 font-medium"
          >
            <FaGithub className="text-xl" />
            View GitHub Profile
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats; 
import React from "react";

const Resources = ({ resources, categoryFilter }) => {
  const filteredResources = categoryFilter
    ? resources.filter((resource) => resource.category === categoryFilter)
    : resources;

  return (
    <div>
      {filteredResources.map((resource, index) => (
        <div key={index} className="bg-gray-100 p-4 mb-4 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold">{resource.title}</h2>
          <p>{resource.description}</p>
          <a href={resource.link} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
            Learn More
          </a>
        </div>
      ))}
    </div>
  );
};

export default Resources;

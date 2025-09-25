import PropTypes from "prop-types";

function Child({ message }) {
  const charCount = message.replace(/\s/g, "").length;

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
      {/* Header */}
      <h2 className="text-lg font-bold text-indigo-600 border-b pb-2 mb-4">
        Child Component
      </h2>

      {/* Content */}
      {message ? (
        <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
          <p className="text-gray-800 mb-2">
            <span className="font-semibold text-indigo-700">Message:</span>{" "}
            {message}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Character Count:</span> {charCount}
          </p>
        </div>
      ) : (
        <p className="text-gray-400 mt-4 text-center italic">
          No message yet...
        </p>
      )}
    </div>
  );
}

Child.propTypes = {
  message: PropTypes.string.isRequired,
};

export default Child;

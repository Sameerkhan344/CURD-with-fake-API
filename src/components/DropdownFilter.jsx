const DropdownFilter = ({
  uniqueCategories,
  CategoryHandlerChange,
  selectedCategory,
}) => {
  return (
    <div>
      <label>Filter : </label>
      <select
        // onChange={CategoryHandlerChange}
        // value={selectedCategory}
        className="border-black border px-5 py-1"
      >
        {/* {uniqueCategories.map((category) => {
          return (
            <option value={category.name} key={category}>
              {category}
            </option>
          );
        })} */}
      </select>
    </div>
  );
};
export default DropdownFilter;

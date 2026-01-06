import { getStudentId } from "../services/serviceToken";

const getStudentId = () => {
  const id = getStudentId();
  return {
    id: id,
  };
};
export default getStudentId;

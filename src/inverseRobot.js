'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const arrValues = Object.values(robot);
  const uniqueArr = new Set(arrValues);
  const newObj = {};

  if (arrValues.length !== uniqueArr.size) {
    return null;
  }

  for (const key in robot) {
    newObj[robot[key]] = key;
  }

  return newObj;
}

module.exports = inverseRobot;

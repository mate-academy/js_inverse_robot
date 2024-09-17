'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const objValues = Object.values(robot);
  const objKeys = Object.keys(robot);
  const noDuplicates = Array.from(new Set(objValues));

  if (noDuplicates.length < objValues.length) {
    return null;
  }

  const inverseObj = {};

  objKeys.forEach((key, index) => {
    inverseObj[objValues[index]] = key;
  });

  return inverseObj;
}

module.exports = inverseRobot;

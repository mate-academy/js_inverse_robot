'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};
  const objectValue = Object.values(robot);

  if (objectValue.length !== [...new Set(objectValue)].length) {
    return null;
  }

  Object.entries(robot).forEach(([key, value]) => {
    result[value] = key;
  });

  return result;
}

module.exports = inverseRobot;

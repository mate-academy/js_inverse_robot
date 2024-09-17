'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newObject = {};

  for (const key in robot) {
    const objectKey = robot[key];

    if (!newObject[objectKey]) {
      newObject[objectKey] = key;
    } else {
      return null;
    }
  }

  return newObject;
}

module.exports = inverseRobot;

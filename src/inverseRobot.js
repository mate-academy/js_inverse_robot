'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const outerObject = {};

  for (const key in robot) {
    if (outerObject.hasOwnProperty(robot[key])) {
      return null;
    }

    outerObject[robot[key]] = key;
  }

  return outerObject;
}

module.exports = inverseRobot;

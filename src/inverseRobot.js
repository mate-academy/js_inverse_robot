'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedObj = {};

  for (const key in robot) {
    const inversedKey = robot[key];

    if (inversedObj.hasOwnProperty(inversedKey)) {
      return null;
    }

    inversedObj[inversedKey] = key;
  }

  return inversedObj;
}

module.exports = inverseRobot;

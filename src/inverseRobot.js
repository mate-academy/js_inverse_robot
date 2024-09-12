'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const roboCopy = {};

  for (const key in robot) {
    if (roboCopy.hasOwnProperty(robot[key])) {
      return null;
    }

    roboCopy[robot[key]] = key;
  }

  return roboCopy;
}

module.exports = inverseRobot;

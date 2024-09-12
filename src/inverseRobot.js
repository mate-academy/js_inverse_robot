'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newCopy = {};

  for (const value in robot) {
    const newKey = robot[value];

    if (newCopy.hasOwnProperty(newKey)) {
      return null;
    }

    newCopy[newKey] = value;
  }

  return newCopy;
}

module.exports = inverseRobot;

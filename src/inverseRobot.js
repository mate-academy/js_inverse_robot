'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newArr = {};

  for (const prop in robot) {
    if (newArr.hasOwnProperty(robot[prop])) {
      return null;
    }
    newArr[robot[prop]] = prop;
  }

  return newArr;
}

module.exports = inverseRobot;

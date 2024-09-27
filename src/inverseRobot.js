'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newObj = {};
  const arrayCheck = [];

  for (const prop in robot) {
    if (arrayCheck.includes(robot[prop])) {
      return null;
    }

    arrayCheck.push(robot[prop]);

    newObj[robot[prop]] = prop;
  }

  return newObj;
}

module.exports = inverseRobot;
